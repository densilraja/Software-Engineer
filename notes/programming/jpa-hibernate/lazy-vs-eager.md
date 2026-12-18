# Lazy vs Eager Loading

> **Level:** Intermediate · Lazy relations load when first used, eager relations load immediately, and picking wrong causes slow queries or LazyInitializationException.

## In one line

Make relations LAZY by default and load what each use case needs on purpose.

## Real-life analogy

Ordering food. Eager is the restaurant bringing every side dish with your main course whether you asked or not. Lazy is a waiter who brings a side dish only when you ask for it, but if the kitchen has already closed (the session is closed), asking gets you nothing but an apology (an exception).

## Why it exists

- **Without lazy loading:** loading one order could pull the customer, all items, each product and their categories, thousands of rows you never use.
- **With it:** you load the root object fast and decide per query what else to fetch.

## How it works

Each numbered step below matches one move in the animation above.

**Inside the transaction**

1. **Service** → **Database** (`SELECT order`): Loading the order runs one query.
2. **Database** → **customer** (`JOIN customer (EAGER)`): ManyToOne and OneToOne default to EAGER, so the customer is fetched right away even if you never use it.
3. **Order** → **items proxy** (`items = proxy`): OneToMany defaults to LAZY. Hibernate puts an empty proxy collection there.
4. **Service** → **items proxy** (`order.getItems().size()`): The first real use of the collection triggers loading.
5. **items proxy** → **Database** (`SELECT items`): A second query runs only when the items are needed.

**Outside the transaction**

6. **Controller / JSON** → **items proxy** (`serialize items`): The transaction is over, so the session is closed: LazyInitializationException.
7. **Service** → **Database** (`JOIN FETCH / DTO`): Fix it by fetching what you need in the query (JOIN FETCH, @EntityGraph) or returning a DTO.

## Small example

```java
@Entity
public class Order {
    @ManyToOne(fetch = FetchType.LAZY)       // default would be EAGER
    private Customer customer;

    @OneToMany(mappedBy = "order")           // LAZY by default
    private List<OrderItem> items;
}

public interface OrderRepository extends JpaRepository<Order, Long> {
    @EntityGraph(attributePaths = {"customer", "items"})
    Optional<Order> findWithDetailsById(Long id);
}
```

**Expected output** for `findWithDetailsById(42)`:

```text
select o.*, c.*, i.* from orders o
  left join customer c on c.id=o.customer_id
  left join order_item i on i.order_id=o.id
 where o.id=?
```

## Hands-on: more code and commands

### Defaults

| Annotation | Default | Recommended |
|---|---|---|
| `@ManyToOne` | EAGER | LAZY |
| `@OneToOne` | EAGER | LAZY |
| `@OneToMany` | LAZY | LAZY |
| `@ManyToMany` | LAZY | LAZY |

### Ways to load what you need

```java
// 1. JPQL fetch join
@Query("select o from Order o join fetch o.customer where o.status = :s")
List<Order> findByStatusWithCustomer(String s);

// 2. Entity graph
@EntityGraph(attributePaths = "items")
List<Order> findByCustomerId(Long customerId);

// 3. DTO projection: only the columns you need, no entities, no lazy issues
record OrderRow(Long id, String customerName, BigDecimal total) { }
@Query("select new com.shop.OrderRow(o.id, c.name, o.total) from Order o join o.customer c")
List<OrderRow> listRows();
```

### Reproduce LazyInitializationException

```java
Order o = orderService.find(42L);          // transaction already finished
o.getItems().size();                        // org.hibernate.LazyInitializationException:
                                            // failed to lazily initialize a collection ... no Session
```

## Real project use

An order details API returns order, customer name and items, while the orders list page only needs id, date and total. The team writes one `@EntityGraph` method for the details page and a DTO projection for the list, and keeps every relation LAZY so neither page pays for the other.

## Common mistakes

- Switching a relation to EAGER to "fix" LazyInitializationException. It fixes one screen and slows every other query.
- Relying on `open-in-view` so lazy loading happens during JSON serialisation.
- Two collection fetch joins in one query, which causes `MultipleBagFetchException` or a huge cartesian product. Fetch one collection per query or use Sets and batch size.
- Calling `Hibernate.initialize()` in a loop, which is the N+1 problem again.

## Interview corner

<details><summary>What is LazyInitializationException and how do you fix it?</summary>
It happens when a lazy proxy is accessed after its session is closed. Fix it by fetching the data inside the transaction with JOIN FETCH, @EntityGraph or a DTO query, not by making the relation EAGER.
</details>

<details><summary>What are the default fetch types?</summary>
ManyToOne and OneToOne are EAGER; OneToMany and ManyToMany are LAZY.
</details>

<details><summary>Why is EAGER risky?</summary>
It applies to every query on that entity, including ones that do not need the relation, and with JPQL it is often loaded with extra SELECTs, which can cause N+1.
</details>

<details><summary>How does Hibernate implement lazy loading?</summary>
With proxies: a generated subclass for single relations, and a persistent collection wrapper for collections. The first real access triggers a SELECT through the open session.
</details>

## Quick revision

- **Defaults:** ToOne EAGER, ToMany LAZY. Change ToOne to LAZY.
- **LazyInitializationException:** proxy touched after the session closed.
- **Fix:** JOIN FETCH, `@EntityGraph`, or DTO projections.
- **Do not** switch to EAGER as a fix.
- **One collection fetch join per query** to avoid cartesian products.
