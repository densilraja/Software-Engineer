# Optimistic vs Pessimistic Locking

> Two users edit the same row at the same time. Without protection, the last write silently overwrites the first one. This is the **lost update** problem. **Optimistic locking** detects the conflict at commit time using a version number. **Pessimistic locking** blocks others by locking the row in the database first.

## Lost update
```
T1: read stock=10          T2: read stock=10
T1: set stock=9, save      T2: set stock=9, save   ← one sale is lost (should be 8)
```

## Optimistic locking (`@Version`)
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
```java
@Retryable(retryFor = ObjectOptimisticLockingFailureException.class, maxAttempts = 3)
@Transactional
public void sell(long id) {
    Product p = repo.findById(id).orElseThrow();
    if (p.getStock() == 0) throw new OutOfStockException();
    p.setStock(p.getStock() - 1);
}
```
For REST APIs, send the version as an **ETag** and require `If-Match`. A stale version returns **412 Precondition Failed**.

## Pessimistic locking (`SELECT … FOR UPDATE`)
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

## Choosing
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

## Interview questions
<details><summary>How does @Version work?</summary>Hibernate includes the version in the UPDATE's WHERE clause and increments it. If no row matches, another transaction changed it first, so it throws OptimisticLockException.</details>
<details><summary>When would you choose pessimistic locking?</summary>When conflicts are frequent and retries would be expensive or unfair, for example many users buying the last few items. You lock the row with SELECT … FOR UPDATE for a short transaction.</details>
<details><summary>Can pessimistic locks deadlock?</summary>Yes, if two transactions lock rows in different orders. Lock in a consistent order, keep transactions short and use lock timeouts.</details>

## Quick recap
Optimistic means a version check at write time and retry on conflict. Pessimistic means locking the row first so others wait. For simple counters, an atomic conditional UPDATE is often best.
