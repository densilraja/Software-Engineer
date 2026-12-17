# Spring Data JPA

> **JPA** maps Java objects (entities) to tables; **Hibernate** implements it; **Spring Data JPA** generates repository implementations from interfaces. You get CRUD, paging and derived queries without writing SQL, but you must understand what SQL is produced.

## Entity and repository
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

## Persistence context (first-level cache)
- Inside a transaction, the `EntityManager` tracks loaded entities: the **same row = same object**.
- **Dirty checking**: modify a managed entity and Hibernate issues the `UPDATE` at flush/commit; no `save()` needed.
- Entity states: **transient → managed → detached → removed**.

## Fetching and the N+1 problem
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

## Useful settings
```yaml
spring:
  jpa:
    open-in-view: false
    hibernate.ddl-auto: validate      # schema by Flyway/Liquibase, not Hibernate
    properties.hibernate.jdbc.batch_size: 50
```

## Real-world view
Flyway migrations own the schema; entities are mapped with LAZY everywhere; read endpoints use projections or `join fetch`; SQL logging (or datasource-proxy) in tests catches N+1 regressions.

## Interview questions
<details><summary>What is the N+1 problem?</summary>One query loads N parents, then accessing a lazy collection triggers one query per parent. Solve with fetch joins, entity graphs or batch fetching.</details>
<details><summary>save() vs dirty checking?</summary>For managed entities inside a transaction changes are flushed automatically; save() is needed for new entities (persist) or detached ones (merge).</details>
<details><summary>What does @Version do?</summary>Optimistic locking: updates include WHERE version = ?, and a concurrent change causes an OptimisticLockException instead of a lost update.</details>

## Quick recap
- Entities + repositories; derived queries and @Query.
- Persistence context gives identity and dirty checking.
- Make relations LAZY and fix N+1 with fetch joins/entity graphs.
