# Spring Data JPA

> **Level:** Intermediate · JPA maps Java objects (entities) to tables; Hibernate implements it; Spring Data JPA generates repository implementations from interfaces.

## In one line

JPA maps Java objects (entities) to tables; Hibernate implements it; Spring Data JPA generates repository implementations from interfaces.

## Real-life analogy

Instead of hand-writing the same SQL `SELECT` and `INSERT` for every table, Spring Data JPA is a smart assistant who reads your method name (`findByEmail`) and writes the SQL for you.

## Why it exists

- **Without it:** Without **Spring Data JPA**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** JPA maps Java objects (entities) to tables; Hibernate implements it; Spring Data JPA generates repository implementations from interfaces.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**N+1**

1. **OrderService** → **OrderRepository** (`findAll()`): Load 100 orders.
2. **Hibernate** → **PostgreSQL** (`select * from orders`): 1 query.
3. **OrderService** → **Persistence context** (`order.getLines() ×100`): Lines is LAZY, so each access triggers a load.
4. **Hibernate** → **PostgreSQL** (`select … where order_id=? ×100`): 100 more queries: the N+1 problem.

**Fetch join**

5. **OrderService** → **OrderRepository** (`findAllWithLines()`): A query with join fetch (or @EntityGraph).
6. **Hibernate** → **PostgreSQL** (`1 query with JOIN`): Orders and lines arrive together.
7. **Hibernate** → **Persistence context** (`managed entities`): Accessing lines now needs no extra queries.

**Dirty checking**

8. **OrderService** → **OrderRepository** (`findById(42)`): Inside @Transactional.
9. **OrderRepository** → **Persistence context** (`Order#42 managed`): Hibernate keeps a snapshot of its loaded state.
10. **OrderService** (`order.setStatus(SHIPPED)`): Only the Java object changes; no save() call.
11. **Persistence context** → **Hibernate** (`commit → flush: state differs`): At commit Hibernate compares with the snapshot.
12. **Hibernate** → **PostgreSQL** (`update orders set status=?, version=6 where id=42 and version=5`): Dirty checking plus @Version optimistic locking.

## Small example

```yaml
spring:
  datasource: { url: jdbc:postgresql://localhost:5432/shop, username: app, password: dev }
  jpa:
    hibernate.ddl-auto: validate          # schema managed by Flyway/Liquibase
    open-in-view: false
    properties.hibernate.jdbc.batch_size: 50
logging.level.org.hibernate.SQL: debug    # see the generated SQL
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Entity and repository

```java
@Entity @Table(name = "orders")
class Order {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
  String customerId;
  @Enumerated(EnumType.STRING) Status status;
  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
  List<OrderLine> lines = new ArrayList<>();
  @Version long version;                    // optimistic locking
}

interface OrderRepository extends JpaRepository<Order, Long> {
  List<Order> findByCustomerIdAndStatus(String customerId, Status status);   // derived query
  @Query("select o from Order o join fetch o.lines where o.id = :id")
  Optional<Order> findWithLines(long id);
  Page<Order> findByStatus(Status s, Pageable p);
}
```

### Fetching and the N+1 problem

| Relation | Default fetch |
|---|---|
| `@ManyToOne`, `@OneToOne` | EAGER (change to LAZY) |
| `@OneToMany`, `@ManyToMany` | LAZY |

```text
List<Order> orders = repo.findAll();       → 1 query
orders.forEach(o -> o.getLines().size());  → N more queries  ❌ N+1
```
Fixes: `join fetch`, `@EntityGraph(attributePaths = "lines")`, batch fetching (`hibernate.default_batch_fetch_size=50`), or DTO projections.

`LazyInitializationException` = touching a lazy relation after the session closed. Fetch what you need inside the transaction; don't rely on open-in-view (`spring.jpa.open-in-view=false`).

### Useful settings

```yaml
spring:
  jpa:
    open-in-view: false
    hibernate.ddl-auto: validate      # schema by Flyway/Liquibase, not Hibernate
    properties.hibernate.jdbc.batch_size: 50
```

### Complete working example: entities, relations, queries

```java
@Entity
@Table(name = "orders")
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.SEQUENCE) private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    @Enumerated(EnumType.STRING) private Status status = Status.NEW;
    private Instant createdAt = Instant.now();
    @Version private Long version;

    public void addItem(OrderItem item) { items.add(item); item.setOrder(this); }   // keep both sides in sync
}

@Entity
public class OrderItem {
    @Id @GeneratedValue(strategy = GenerationType.SEQUENCE) private Long id;
    @ManyToOne(fetch = FetchType.LAZY) private Order order;
    private String sku; private int qty; private long pricePaise;
}

public interface OrderRepository extends JpaRepository<Order, Long> {
    // derived query
    List<Order> findByCustomerIdAndStatusOrderByCreatedAtDesc(Long customerId, Status status);

    // fetch join: avoids N+1 when you need items
    @Query("select distinct o from Order o join fetch o.items where o.customer.id = :cid")
    List<Order> findWithItems(@Param("cid") Long customerId);

    // or entity graph
    @EntityGraph(attributePaths = "items")
    Optional<Order> findWithItemsById(Long id);

    // projection (only the columns you need)
    interface OrderSummary { Long getId(); Status getStatus(); Instant getCreatedAt(); }
    List<OrderSummary> findTop10ByCustomerIdOrderByCreatedAtDesc(Long customerId);

    // native SQL + paging
    @Query(value = "select * from orders where created_at > now() - interval '7 days'", nativeQuery = true)
    Page<Order> recent(Pageable pageable);

    // bulk update
    @Modifying @Transactional
    @Query("update Order o set o.status = 'CANCELLED' where o.status = 'NEW' and o.createdAt < :cutoff")
    int cancelStale(@Param("cutoff") Instant cutoff);
}
```

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **Spring Data JPA** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Data JPA** locally.
- Copying a snippet from the internet without checking how **Spring Data JPA** behaves under real production load.

## Interview corner

<details><summary>What is the N+1 problem?</summary>
One query loads N parents, then accessing a lazy collection triggers one query per parent. Solve with fetch joins, entity graphs or batch fetching.
</details>

<details><summary>save() vs dirty checking?</summary>
For managed entities inside a transaction changes are flushed automatically; save() is needed for new entities (persist) or detached ones (merge).
</details>

<details><summary>What does @Version do?</summary>
Optimistic locking: updates include WHERE version = ?, and a concurrent change causes an OptimisticLockException instead of a lost update.
</details>

## Quick revision

- **What it is:** JPA maps Java objects (entities) to tables; Hibernate implements it; Spring Data JPA generates repository implementations from interfaces.
- Entities + repositories; derived queries and @Query.
- Persistence context gives identity and dirty checking.
- Make relations LAZY and fix N+1 with fetch joins/entity graphs.
- Inside a transaction, the `EntityManager` tracks loaded entities: the **same row = same object**.

<details><summary>Quick comparison table (extra reference)</summary>

| Relation | Default fetch |
|---|---|
| `@ManyToOne`, `@OneToOne` | EAGER (change to LAZY) |
| `@OneToMany`, `@ManyToMany` | LAZY |

</details>
