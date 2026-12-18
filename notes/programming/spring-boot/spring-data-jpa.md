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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **OrderService** → **OrderRepository** (`findAll()`): Load 100 orders.
2. **Hibernate** → **PostgreSQL** (`select * from orders`): 1 query.
3. **OrderService** → **Persistence context** (`order.getLines() ×100`): Lines is LAZY, so each access triggers a load.
4. **Hibernate** → **PostgreSQL** (`select … where order_id=? ×100`): 100 more queries: the N+1 problem.
5. **OrderService** → **OrderRepository** (`findAllWithLines()`): A query with join fetch (or @EntityGraph).
6. **Hibernate** → **PostgreSQL** (`1 query with JOIN`): Orders and lines arrive together.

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

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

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
