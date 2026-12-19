# Optimistic vs Pessimistic Locking

> **Level:** Advanced · Two users edit the same row at the same time.

## In one line

Two users edit the same row at the same time.

## Real-life analogy

Think of a lock like the latch on a train washroom door. Only one person enters at a time; the next waits until it clicks open.

## Why it exists

- **Without it:** Without **Optimistic vs Pessimistic Locking**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Two users edit the same row at the same time.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Optimistic (@Version)**

1. **Buyer A tx** → **product 42** (`read stock=1, v5`): The kitchen has 1 Chicken Biryani left. Ravi's checkout reads stock=1 with version 5. No lock is taken.
2. **Buyer B tx** → **product 42** (`read stock=1, v5`): Read stock=1, v5
3. **Buyer A tx** → **product 42** (`UPDATE … SET v=6 WHERE v=5 → 1 row`): A commits first and the version becomes 6.
4. **Buyer A tx** → **Sold** (`commit`): Commit
5. **Buyer B tx** → **product 42** (`UPDATE … WHERE v=5 → 0 rows`): The version no longer matches.
6. **Buyer B tx** → **Conflict / out of stock** (`OptimisticLockException → retry`): B retries, sees stock=0 and reports out of stock.

**Pessimistic (FOR UPDATE)**

7. **Buyer A tx** → **Row lock** (`SELECT … FOR UPDATE`): @Lock(PESSIMISTIC_WRITE) locks the row in the database.
8. **Buyer B tx** → **Row lock** (`SELECT … FOR UPDATE (blocks)`): B waits, up to the lock timeout.
9. **Buyer A tx** → **product 42** (`stock 1 → 0, commit`): A updates and commits, which releases the lock.
10. **Buyer A tx** → **Sold** (`sold`): Sold
11. **Row lock** → **Buyer B tx** (`lock granted, reads stock=0`): B now sees the committed value.
12. **Buyer B tx** → **Conflict / out of stock** (`out of stock`): Correct result with no retry, at the cost of blocking.

## Small example

```java
// Minimal example: Optimistic vs Pessimistic Locking
@Retryable(retryFor = ObjectOptimisticLockingFailureException.class, maxAttempts = 3)
@Transactional
public void sell(long id) {
    Product p = repo.findById(id).orElseThrow();
    if (p.getStock() == 0) throw new OutOfStockException();
    p.setStock(p.getStock() - 1);
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Lost update

```
T1: read stock=10          T2: read stock=10
T1: set stock=9, save      T2: set stock=9, save   ← one sale is lost (should be 8)
```

### Optimistic locking (`@Version`)

```java
@Entity
class Product {
    @Id Long id;
    int stock;
    @Version Long version;      // Hibernate manages it
}
```
Hibernate adds the version to the UPDATE:
```sql
UPDATE product SET stock=9, version=6 WHERE id=42 AND version=5;
-- 0 rows updated → someone else changed it → ObjectOptimisticLockingFailureException
```
Handle the exception by retrying or by telling the user "data changed, reload":
For REST APIs, send the version as an **ETag** and require `If-Match`. A stale version returns **412 Precondition Failed**.

### Pessimistic locking (`SELECT … FOR UPDATE`)

```java
interface ProductRepo extends JpaRepository<Product, Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @QueryHints(@QueryHint(name = "jakarta.persistence.lock.timeout", value = "3000"))
    @Query("select p from Product p where p.id = :id")
    Optional<Product> findForUpdate(Long id);
}
```
```sql
SELECT * FROM product WHERE id=42 FOR UPDATE;   -- T2 blocks here until T1 commits
```
- `PESSIMISTIC_READ` gives a shared lock (`FOR SHARE`). `PESSIMISTIC_WRITE` gives an exclusive lock.
- `FOR UPDATE SKIP LOCKED` lets job workers each grab different rows.
- `NOWAIT` or a lock timeout makes the call fail fast instead of waiting.
- Must run inside a transaction. Keep that transaction short.

### Choosing

| | Optimistic | Pessimistic |
|---|---|---|
| Conflicts | Rare | Frequent / hot rows |
| Cost | No DB locks, a retry on conflict | Blocking, risk of deadlocks |
| Good for | User edits forms, most CRUD | Seat booking, balances, inventory flash sales, job queues |
| Works across HTTP requests | Yes (version travels with the data) | No (lock is held only inside one transaction) |

Alternative for counters: an **atomic conditional update** with no read at all:
```sql
UPDATE product SET stock = stock - 1 WHERE id = 42 AND stock > 0;   -- check rows affected
```

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- `FOR UPDATE SKIP LOCKED` lets job workers each grab different rows.
- `NOWAIT` or a lock timeout makes the call fail fast instead of waiting.
- Skipping the basics of **Optimistic vs Pessimistic Locking** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>How does @Version work?</summary>
Hibernate includes the version in the UPDATE's WHERE clause and increments it. If no row matches, another transaction changed it first, so it throws OptimisticLockException.
</details>

<details><summary>When would you choose pessimistic locking?</summary>
When conflicts are frequent and retries would be expensive or unfair, for example many users buying the last few items. You lock the row with SELECT … FOR UPDATE for a short transaction.
</details>

<details><summary>Can pessimistic locks deadlock?</summary>
Yes, if two transactions lock rows in different orders. Lock in a consistent order, keep transactions short and use lock timeouts.
</details>

## Quick revision

- **What it is:** Two users edit the same row at the same time.
- `PESSIMISTIC_READ` gives a shared lock (`FOR SHARE`). `PESSIMISTIC_WRITE` gives an exclusive lock.
- `FOR UPDATE SKIP LOCKED` lets job workers each grab different rows.
- `NOWAIT` or a lock timeout makes the call fail fast instead of waiting.
- Must run inside a transaction. Keep that transaction short.

<details><summary>Quick comparison table (extra reference)</summary>

| | Optimistic | Pessimistic |
|---|---|---|
| Conflicts | Rare | Frequent / hot rows |
| Cost | No DB locks, a retry on conflict | Blocking, risk of deadlocks |
| Good for | User edits forms, most CRUD | Seat booking, balances, inventory flash sales, job queues |
| Works across HTTP requests | Yes (version travels with the data) | No (lock is held only inside one transaction) |

</details>
