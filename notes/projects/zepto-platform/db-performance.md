# Database Performance: Hikari, Transactions and Queries

> The settings and habits that keep the MySQL side fast and safe under load.

## In one line

A tuned Hikari pool, short transactions with nothing slow inside, read-only transactions for reads, batch fetching instead of N+1, pagination limits, and an index for every foreign key and hot query.

## HikariCP settings

```yaml
spring:
  datasource:
    hikari:
      pool-name: zepto-hikari
      maximum-pool-size: ${DB_POOL_SIZE:10}   # 20 in prod
      minimum-idle: 2
      connection-timeout: 5000          # fail after 5 s instead of hanging
      max-lifetime: 1800000             # 30 min, below MySQL wait_timeout
      leak-detection-threshold: 60000   # warn if a connection is held 60 s
```

- A bigger pool is not always faster: MySQL does best with a pool near `cores * 2`. With 200 Tomcat threads (prod) and 20 connections, requests queue for a connection instead of overloading the DB.
- `connection-timeout: 5000` turns pool exhaustion into fast errors you can see, not frozen threads.
- `leak-detection-threshold` logs a stack trace when code holds a connection too long.

## Transaction boundaries

| Rule | Example in the project |
| --- | --- |
| Reads use `@Transactional(readOnly = true)` | lists, get by id; Hibernate skips dirty checking |
| No network calls inside a transaction | Razorpay order created between two `TransactionTemplate` blocks |
| Locks only inside a transaction | `Propagation.MANDATORY` on reserve, commit, release |
| Side effects after commit | `@TransactionalEventListener` |
| Keep failure records | `noRollbackFor` on login, verify, reset password |
| Independent commit | `REQUIRES_NEW` for revoking a token family |

## JPA settings

```yaml
spring:
  jpa:
    open-in-view: false
    properties:
      hibernate:
        default_batch_fetch_size: 50     # load lazy collections 50 parents at a time
        jdbc:
          batch_size: 50
          time_zone: UTC
        order_inserts: true
        order_updates: true
        query:
          fail_on_pagination_over_collection_fetch: true
```

- `default_batch_fetch_size: 50` turns the N+1 problem (1 query for orders + 1 per order for items) into 1 + N/50 queries.
- `fail_on_pagination_over_collection_fetch` throws instead of silently paging in memory when a query both fetch-joins a collection and paginates.
- `@EntityGraph` loads exactly what a query needs (inventory rows with their product in one go).
- Paging is capped: `max-page-size: 100`.

## Indexes (V4 and V7)

- An index on every foreign key (MySQL needs them for joins and for deletes on the parent).
- Composite indexes for hot filters: `idx_orders_user_created (user_id, created_at)` for "my orders", `idx_orders_status_due (order_status, payment_due_at)` for the expiry job, `idx_products_category_active (category_id, active, deleted_at)` for the shop, `idx_coupon_redemptions_coupon_user` for per-user coupon limits, outbox `(status, next_attempt_at)`, OTPs `(user_id, used_at, expires_at)`.
- `FULLTEXT (name, description)` on products for search.

```sql
EXPLAIN SELECT * FROM orders WHERE user_id = 17 ORDER BY created_at DESC LIMIT 20;
-- type: ref, key: idx_orders_user_created, rows: 20   (not ALL)
```

## Optimistic and pessimistic locking together

- Default: every entity has `@Version`. Two admins editing a product: the second gets 409 `CONCURRENT_MODIFICATION`.
- Hot rows (inventory, coupons): `PESSIMISTIC_WRITE` so buyers queue rather than fail.

## Interview corner

<details><summary>How did you size the connection pool?</summary>

Start small: 10 locally, 20 in prod for a 2-4 core database. Pool size is about how many queries the DB can run in parallel, not how many users you have. I watch `hikaricp.connections.active` and pending threads in Grafana; if threads wait for connections while the DB CPU is low, raise it; if DB CPU is high, a bigger pool makes it worse.
</details>

<details><summary>What is the N+1 problem and how did you avoid it?</summary>

Loading 20 orders, then touching `order.getItems()` on each, fires 1 + 20 queries. Fixes used here: `@EntityGraph` or fetch joins for the detail query, `default_batch_fetch_size` for lists, and DTO mapping inside the transaction with open-in-view off so lazy loads cannot happen later.
</details>

## Quick revision

- Hikari: pool 10/20, min idle 2, 5 s timeout, 30 min lifetime, 60 s leak detection.
- Short transactions, readOnly reads, no HTTP inside, MANDATORY for locks, after-commit side effects.
- Batch fetch 50, JDBC batch 50, open-in-view off, page size max 100.
- Indexes on all FKs and hot queries, FULLTEXT for search; @Version + pessimistic where hot.
