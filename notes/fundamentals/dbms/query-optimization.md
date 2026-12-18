# Query Optimization

> **Level:** Advanced · The query planner turns SQL into an execution plan by estimating the cost of alternatives using table statistics.

## In one line

The query planner turns SQL into an execution plan by estimating the cost of alternatives using table statistics.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025'—instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Query Optimization**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The query planner turns SQL into an execution plan by estimating the cost of alternatives using table statistics.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **SQL** → **Parser / rewriter** (`parse`): SQL becomes a query tree; views are expanded.
2. **Parser / rewriter** → **Planner** (`possible plans`): The planner enumerates access methods and join orders.
3. **Statistics** → **Planner** (`est. 0.5% rows match`): Statistics estimate selectivity of placed_at > now()-7d.
4. **Planner** → **Seq Scan plan** (`only option: Seq Scan`): No index on placed_at.
5. **Seq Scan plan** (`actual 1.8 s`): EXPLAIN ANALYZE shows most time in the Seq Scan node.
6. **Index Scan plan** (`CREATE INDEX CONCURRENTLY ON orders(placed_at)`): Built without blocking writes.

## Small example

```sql
-- Minimal example: Query Optimization
EXPLAIN (ANALYZE, BUFFERS)
SELECT o.id, o.total FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE c.city = 'Chennai' AND o.placed_at > now() - interval '7 days';
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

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
