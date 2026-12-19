# Query Optimization

> **Level:** Advanced · The query planner turns SQL into an execution plan by estimating the cost of alternatives using table statistics.

## In one line

The query planner turns SQL into an execution plan by estimating the cost of alternatives using table statistics.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Query Optimization**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The query planner turns SQL into an execution plan by estimating the cost of alternatives using table statistics.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Slow plan**

1. **SQL** → **Parser / rewriter** (`parse`): SQL becomes a query tree; views are expanded.
2. **Parser / rewriter** → **Planner** (`possible plans`): The planner enumerates access methods and join orders.
3. **Statistics** → **Planner** (`est. 0.5% rows match`): Statistics estimate selectivity of placed_at > now()-7d.
4. **Planner** → **Seq Scan plan** (`only option: Seq Scan`): No index on placed_at.
5. **Seq Scan plan** (`actual 1.8 s`): EXPLAIN ANALYZE shows most time in the Seq Scan node.

**After index**

6. **Index Scan plan** (`CREATE INDEX CONCURRENTLY ON orders(placed_at)`): Built without blocking writes.
7. **Statistics** → **Planner** (`ANALYZE: fresh stats`): Accurate estimates matter as much as the index.
8. **Planner** → **Seq Scan plan** (`cost 52000`): Still considered…
9. **Planner** → **Index Scan plan** (`cost 180 → chosen`): The cheapest estimated plan wins.
10. **Index Scan plan** (`actual 4 ms`): Re-run EXPLAIN ANALYZE to confirm estimated ≈ actual rows.

## Small example

```sql
-- Minimal example: Query Optimization
EXPLAIN (ANALYZE, BUFFERS)
SELECT o.id, o.total FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE c.city = 'Chennai' AND o.placed_at > now() - interval '7 days';
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Reading a plan (PostgreSQL)

```text
Hash Join  (cost=… rows=120) (actual time=0.9..4.1 rows=134 loops=1)
  Hash Cond: (o.customer_id = c.id)
  ->  Index Scan using idx_orders_placed_at on orders o  (actual rows=5210)
  ->  Hash
        ->  Bitmap Heap Scan on customers c  (actual rows=880)
              Recheck Cond: (city = 'Chennai')
              ->  Bitmap Index Scan on idx_customers_city
Planning Time: 0.3 ms   Execution Time: 4.4 ms
```
Read bottom-up/inside-out. Compare **estimated vs actual rows**: big mismatches → bad statistics → bad plans.

### Practice: read a plan and fix a slow query

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT c.name, SUM(o.amount_paise)
FROM orders o JOIN customer c ON c.id = o.customer_id
WHERE o.created_at >= now() - INTERVAL '30 days'
GROUP BY c.name;
-- look for: Seq Scan on large tables, rows estimate vs actual far apart, Sort/Hash spilling to disk

-- fixes
CREATE INDEX idx_orders_created ON orders(created_at);
ANALYZE orders;                                         -- refresh statistics

-- anti-patterns → rewrites
SELECT * FROM orders WHERE date(created_at) = '2026-12-18';                       -- function kills index
SELECT * FROM orders WHERE created_at >= '2026-12-18' AND created_at < '2026-12-19'; -- sargable

SELECT * FROM orders ORDER BY id LIMIT 20 OFFSET 100000;                          -- slow deep paging
SELECT * FROM orders WHERE id > 100020 ORDER BY id LIMIT 20;                       -- keyset pagination

-- top slow queries (PostgreSQL, pg_stat_statements extension)
SELECT query, calls, mean_exec_time, total_exec_time
FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 10;
```
MySQL: `EXPLAIN ANALYZE …`, slow query log (`slow_query_log=ON`, `long_query_time=1`).

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **Query Optimization** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Query Optimization** locally.
- Copying a snippet from the internet without checking how **Query Optimization** behaves under real production load.

## Interview corner

<details><summary>Why might the database ignore your index?</summary>
Low selectivity makes a sequential scan cheaper, the predicate isn't sargable (function, cast, leading wildcard), or statistics are wrong.
</details>

<details><summary>Why is OFFSET pagination slow?</summary>
The database must produce and discard all skipped rows; keyset pagination seeks directly using an index.
</details>

<details><summary>Hash join vs nested loop?</summary>
Nested loop is best when one side is small and the other indexed; hash join builds a hash table on one side for large equality joins.
</details>

## Quick revision

- **What it is:** The query planner turns SQL into an execution plan by estimating the cost of alternatives using table statistics.
- EXPLAIN ANALYZE; compare estimated and actual rows.
- Know scan types and join algorithms.
- Indexes, sargable predicates, keyset pagination, fresh stats.
- **Watch out:** Skipping the basics of Query Optimization and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Node | When |
|---|---|
| Seq Scan | Large fraction of the table, or no usable index |
| Index Scan | Few rows, ordered access |
| Index Only Scan | Covering index, visibility map up to date |
| Bitmap Index/Heap Scan | Medium selectivity, combine indexes |

</details>
