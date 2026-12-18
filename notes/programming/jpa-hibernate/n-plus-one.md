# The N+1 Problem

> **Level:** Intermediate · One query loads N parents, then N more queries load each parent's relation, and the page slows down as data grows.

## In one line

N+1 is one query for the list plus one extra query per row, usually caused by lazy loading inside a loop.

## Real-life analogy

You need the phone numbers of 100 students. Instead of asking the office for the full class list with numbers once, you get the list of names and then walk back to the office 100 times, once per student.

## Why it exists

- **Without knowing about it:** code that looks innocent (`order.getCustomer().getName()` in a loop) sends hundreds of queries. It passes on a laptop with 5 rows and times out in production.
- **With the fix:** the same page runs one or two queries no matter how many rows there are.

## How it works

Each numbered step below matches one move in the animation above.

**The problem**

1. **OrderService** → **Hibernate** (`findAll()`): Load 100 orders.
2. **Hibernate** → **Database** (`1 × SELECT orders`): One query returns 100 rows.
3. **OrderService** → **Hibernate** (`o.getCustomer() × 100`): The loop touches each lazy customer.
4. **Hibernate** → **Database** (`100 × SELECT customer`): Each touch fires its own query: 1 + N = 101 round trips.
5. **Database** → **SQL log** (`101 statements`): Fast on your laptop with 5 rows, slow in production with thousands.

**The fix**

6. **OrderService** → **JOIN FETCH** (`join fetch customer`): Tell JPA to load the customers in the same query.
7. **JOIN FETCH** → **Database** (`1 × SELECT ... JOIN`): One query, one round trip.
8. **Database** → **SQL log** (`1 statement`): Measure it: enable statistics or a test that asserts the query count.

## Small example

```java
// Problem: 1 + N queries
List<Order> orders = orderRepo.findAll();
orders.forEach(o -> System.out.println(o.getCustomer().getName()));

// Fix: one query
@Query("select o from Order o join fetch o.customer")
List<Order> findAllWithCustomer();
```

**Expected output** with `hibernate.generate_statistics=true`:

```text
Before: 101 JDBC statements executed
After:  1 JDBC statement executed
```

## Hands-on: more code and commands

### Spot it

```properties
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.generate_statistics=true
logging.level.org.hibernate.stat=DEBUG
```

### Fail the build if it comes back

```java
@DataJpaTest
class OrderQueryTest {
    @Autowired OrderRepository repo;
    @Autowired EntityManagerFactory emf;

    @Test
    void listingOrdersUsesOneQuery() {
        Statistics stats = emf.unwrap(SessionFactory.class).getStatistics();
        stats.setStatisticsEnabled(true);
        stats.clear();
        repo.findAllWithCustomer().forEach(o -> o.getCustomer().getName());
        assertEquals(1, stats.getPrepareStatementCount());
    }
}
```

### Four fixes and when to use them

| Fix | Use when |
|---|---|
| `join fetch` in JPQL | one known relation for one query |
| `@EntityGraph(attributePaths=...)` | same, on derived query methods |
| `@BatchSize(size = 50)` or `hibernate.default_batch_fetch_size=50` | many parents with a collection each; turns N queries into N/50 |
| DTO projection | read-only lists; fastest and safest |

## Real project use

An admin dashboard lists 500 recent orders with customer names and item counts. Profiling showed about 1,000 queries per page load. The team switched to a DTO query with a join and a `count()` subquery, and the page went from seconds to milliseconds with a single SQL statement.

## Common mistakes

- Testing with tiny data sets and never looking at the SQL log.
- Fixing N+1 by making the relation EAGER, which often still runs N queries with JPQL.
- Fetch-joining two collections at once and multiplying rows.
- Paginating a query that fetch-joins a collection: Hibernate warns "firstResult/maxResults specified with collection fetch" and pages in memory.

## Interview corner

<details><summary>What is the N+1 select problem?</summary>
Loading a list with one query and then lazily loading a relation for each element, causing N additional queries. Total queries grow with the number of rows.
</details>

<details><summary>How do you detect N+1?</summary>
Turn on SQL logging or Hibernate statistics, use a tool like a datasource proxy or APM, and add tests that assert the number of statements for important queries.
</details>

<details><summary>How do you fix it?</summary>
Fetch the relation in the same query with JOIN FETCH or @EntityGraph, use batch fetching to load relations in groups, or query a DTO with exactly the needed columns.
</details>

<details><summary>Why is paginating with a collection fetch join a problem?</summary>
The join returns one row per child, so LIMIT would cut parents in half. Hibernate loads everything and paginates in memory. Page the parent ids first, then fetch their collections in a second query.
</details>

## Quick revision

- **N+1:** 1 list query + 1 query per row from lazy loading in a loop.
- **Detect:** SQL log, Hibernate statistics, query-count tests.
- **Fix:** JOIN FETCH, `@EntityGraph`, batch size, DTO projections.
- **Do not** paginate with a collection fetch join.
- **EAGER is not a fix.**
