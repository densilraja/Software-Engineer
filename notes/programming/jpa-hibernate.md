# Hibernate & JPA

> **Level:** Intermediate · JPA is the Java standard for mapping objects to tables, and Hibernate is the library that actually does the work behind Spring Data JPA.

## In one line

JPA lets you work with Java objects while Hibernate writes the SQL, tracks changes and decides when to hit the database.

## Real-life analogy

Think of Hibernate as a personal assistant with a notebook. You say "get me order 42", the assistant checks the notebook first, goes to the records room only if needed, and writes down what the order looked like. Later, when you scribble a change on the order, the assistant notices the difference and updates the records room for you at the end of the day.

## Why it exists

- **Without it:** you write JDBC by hand: open connections, build SQL strings, map every column to a field, and remember to update every table you touched.
- **With it:** you load and change objects, and Hibernate generates the SELECT, INSERT, UPDATE and DELETE statements, caches what it loaded and batches writes. You still need to understand what SQL it runs, or you get slow pages and surprise exceptions.

## How it works

Each numbered step below matches one move in the animation above.

**Load and update an order**

1. **OrderService** → **Repository** (`findById(42)`): The service asks the repository for order 42 inside a transaction.
2. **Repository** → **EntityManager** (`em.find(Order, 42)`): Spring Data turns the method into an EntityManager call.
3. **EntityManager** → **Persistence context** (`already loaded?`): Hibernate first checks the persistence context. Nothing there yet.
4. **EntityManager** → **HikariCP** (`borrow connection`): It needs SQL, so it borrows a JDBC connection from the pool.
5. **HikariCP** → **PostgreSQL** (`SELECT ... WHERE id=42`): One SELECT runs. The row becomes a managed Order object.
6. **EntityManager** → **Persistence context** (`store + snapshot`): The entity and a snapshot of its values are kept in the persistence context.
7. **OrderService** → **EntityManager** (`o.setStatus(PAID)`): You just change a field. No save() call is needed for a managed entity.
8. **EntityManager** → **PostgreSQL** (`commit: UPDATE orders`): At commit Hibernate compares with the snapshot (dirty checking) and sends one UPDATE.

**Read it again**

9. **OrderService** → **EntityManager** (`findById(42) again`): Same transaction, same id.
10. **EntityManager** → **Persistence context** (`cache hit`): Returned from the persistence context. No SQL at all.
11. **EntityManager** → **2nd-level cache** (`new tx: 2nd-level?`): In a new transaction the 1st-level cache is empty, so Hibernate can try the optional 2nd-level cache.
12. **2nd-level cache** → **EntityManager** (`hit: no SELECT`): If the entity is cached there, the database is skipped.

## Small example

```java
@Entity
@Table(name = "orders")
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String status;
    @ManyToOne(fetch = FetchType.LAZY)
    private Customer customer;
    // getters and setters
}

public interface OrderRepository extends JpaRepository<Order, Long> { }

@Service
public class OrderService {
    private final OrderRepository repo;
    public OrderService(OrderRepository repo) { this.repo = repo; }

    @Transactional
    public void markPaid(Long id) {
        Order o = repo.findById(id).orElseThrow();
        o.setStatus("PAID");          // no save(): dirty checking sends the UPDATE at commit
    }
}
```

**Expected output** (with `spring.jpa.show-sql=true`):

```text
select o1_0.id, o1_0.customer_id, o1_0.status from orders o1_0 where o1_0.id=?
update orders set customer_id=?, status=? where id=?
```

## Hands-on: more code and commands

### Settings worth knowing

```properties
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.generate_statistics=true   # query counts in the log
spring.jpa.open-in-view=false                               # fail fast instead of lazy loading in the view
spring.jpa.hibernate.ddl-auto=validate                      # never 'update' in production; use Flyway/Liquibase
spring.jpa.properties.hibernate.jdbc.batch_size=50
spring.jpa.properties.hibernate.order_inserts=true
```

### The lessons in this topic

| Lesson | What you learn |
|---|---|
| Entity lifecycle | transient, managed, detached, removed; persist vs merge |
| Mappings | @OneToMany, @ManyToOne, owning side, cascade, orphanRemoval |
| Dirty checking & flush | why no save() is needed, when SQL is actually sent |
| Lazy vs eager | proxies, defaults, LazyInitializationException |
| N+1 problem | how to spot it and fix it with JOIN FETCH, @EntityGraph, batch size |
| Caching levels | 1st-level, 2nd-level and query cache |
| Propagation | REQUIRED, REQUIRES_NEW, NESTED, isolation, rollback rules |

## Real project use

In an e-commerce order service, Hibernate maps Order, OrderItem, Customer and Product. Teams keep relations LAZY, fetch exactly what each API needs with JOIN FETCH or DTO queries, turn off open-in-view, and check the SQL log in tests so a new endpoint doesn't quietly fire hundreds of queries.

## Common mistakes

- Leaving `open-in-view` on and loading lazy data while rendering JSON, which hides N+1 problems.
- Using `ddl-auto=update` in production instead of migrations.
- Returning entities straight from controllers, which exposes internals and triggers lazy loading during serialisation.
- Calling `save()` on an already managed entity and thinking that is what writes the change.

## Interview corner

<details><summary>What is the difference between JPA and Hibernate?</summary>
JPA is a specification (interfaces and annotations in jakarta.persistence). Hibernate is an implementation of it, with extra features such as its own caching options and annotations. Spring Data JPA sits on top and generates repositories.
</details>

<details><summary>What is the persistence context?</summary>
The set of managed entities for one EntityManager (usually one transaction). It acts as a first-level cache and an identity map: the same row is always the same Java object inside it, and changes are tracked for dirty checking.
</details>

<details><summary>Why can a change be saved without calling save()?</summary>
A managed entity is compared with its loaded snapshot at flush time. If a field changed, Hibernate issues an UPDATE automatically before commit.
</details>

<details><summary>Why turn off spring.jpa.open-in-view?</summary>
It keeps the session open until the response is written, so lazy loading happens in the web layer with extra queries and a held connection. Turning it off forces you to fetch what you need inside the service.
</details>

## Quick revision

- **JPA vs Hibernate:** JPA is the spec, Hibernate is the implementation.
- **Persistence context:** per-transaction cache that tracks managed entities.
- **Dirty checking:** changes to managed entities are flushed as UPDATEs at commit.
- **Defaults:** ToOne relations are EAGER, ToMany relations are LAZY. Make everything LAZY and fetch on purpose.
- **Production settings:** `open-in-view=false`, `ddl-auto=validate`, migrations with Flyway or Liquibase.
