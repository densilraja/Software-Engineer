# PostgreSQL in Production

> **Level:** Advanced · Keep PostgreSQL fast under heavy traffic with PgBouncer connection pooling, autovacuum health, pg_stat_statements, and EXPLAIN (ANALYZE, BUFFERS).

## In one line

Keep PostgreSQL fast under heavy traffic with PgBouncer connection pooling, autovacuum health, pg_stat_statements, and EXPLAIN (ANALYZE, BUFFERS).

## Real-life analogy

Because Postgres MVCC keeps old row copies on updates, your table is like a busy restaurant table accumulating empty plates. **Autovacuum** is the busboy clearing dead plates before the dining hall fills up.

## Why it exists

- **Without it:** 50 Spring Boot pods open 1,000 Postgres connections and exhaust RAM, dead tuples bloat tables 3×, and nobody knows which SQL query is eating 80% of CPU.
- **With it:** PgBouncer funnels 1,000 app connections into 40 lean DB connections, `pg_stat_statements` surfaces the top slow query in seconds, and healthy autovacuum keeps indexes tight.

## How it works

Each numbered step below matches one move in the animation above.

1. **40 App Pods** → **PgBouncer** (`800 app conns`): 40 Spring Boot pods open connections to PgBouncer.
2. **PgBouncer** → **PostgreSQL** (`40 DB conns`): PgBouncer hands out real Postgres connections only during active transactions.
3. **Autovacuum** → **PostgreSQL** (`reclaim tuples`): Autovacuum quietly cleans dead rows so indexes stay fast.

## Small example

```sql
-- 1. Find the top 5 queries eating total database time
SELECT left(query, 80) AS sql, calls, round(mean_exec_time::numeric, 1) AS avg_ms
FROM pg_stat_statements
ORDER BY total_exec_time DESC LIMIT 5;

-- 2. Inspect actual execution time AND disk vs RAM reads (BUFFERS!)
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20;
```

**Expected output:** Shows `Index Scan using idx_orders_user_date`, `Buffers: shared hit=4`, and `Execution Time: 0.31 ms` (instead of a slow `Seq Scan`).

## Real project use

When our checkout DB hit 90% CPU during IPL finals, `pg_stat_statements` spotted a single unindexed `ORDER BY` query called 400 times/sec; one concurrent index dropped CPU from 90% to 18%.

## Common mistakes

- Disabling `autovacuum` — dead tuples pile up, queries crawl, and you risk transaction ID (XID) wraparound emergency shutdown.
- Letting 40 microservices each open 30 HikariCP connections (1,200 total!) directly to Postgres without PgBouncer.
- Running `EXPLAIN` without `ANALYZE, BUFFERS` — plain `EXPLAIN` only guesses; `ANALYZE, BUFFERS` measures real time and disk I/O.

## Interview corner

<details><summary>Why does PostgreSQL need VACUUM?</summary>
MVCC doesn't overwrite rows on UPDATE/DELETE; it marks old versions as dead tuples. `VACUUM` reclaims that space for reuse and freezes old transaction IDs to prevent XID wraparound.
</details>

<details><summary>Why put PgBouncer in front of PostgreSQL when Spring Boot already has HikariCP?</summary>
HikariCP pools per pod. With 50 pods × 20 connections = 1,000 Postgres processes (high RAM & context-switch overhead). PgBouncer in transaction-pooling mode multiplexes all 1,000 onto ~40 real DB connections.
</details>

<details><summary>What is the first thing to check when Postgres CPU suddenly spikes?</summary>
Query `pg_stat_activity` for long-running/blocked queries and `pg_stat_statements` for the highest `total_exec_time` SQL.
</details>

## Quick revision

- **MVCC & VACUUM:** Updates leave dead tuples; healthy `autovacuum` reclaims space and prevents XID wraparound.
- **PgBouncer:** Transaction pooling multiplexes hundreds of microservice connections onto a few dozen DB backends.
- **pg_stat_statements:** Tracks calls, mean time, and total time for every normalized SQL query.
- **EXPLAIN (ANALYZE, BUFFERS):** Shows real execution time, Seq Scan vs Index Scan, and RAM hits vs disk reads.
- **Connection sizing:** Fewer active DB connections (e.g. `2 × CPU cores + disks`) often gives HIGHER throughput.
