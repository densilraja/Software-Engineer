# Query Optimization

> The **query planner** turns SQL into an execution plan by estimating the cost of alternatives using table **statistics**. Your job: read plans with `EXPLAIN ANALYZE`, give the planner good indexes and statistics, and write queries it can optimize.

## Reading a plan (PostgreSQL)
```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT o.id, o.total FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE c.city = 'Chennai' AND o.placed_at > now() - interval '7 days';
```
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

## Access methods
| Node | When |
|---|---|
| Seq Scan | Large fraction of the table, or no usable index |
| Index Scan | Few rows, ordered access |
| Index Only Scan | Covering index, visibility map up to date |
| Bitmap Index/Heap Scan | Medium selectivity, combine indexes |

## Join algorithms
| Algorithm | Good for |
|---|---|
| **Nested loop** | Small outer side + index on inner |
| **Hash join** | Large unsorted inputs, equality joins |
| **Merge join** | Both inputs sorted on join key |

## Common fixes
| Problem | Fix |
|---|---|
| Seq scan on a selective filter | Add an index (right column order) |
| Function on column `WHERE date(created)=…` | Range predicate or expression index |
| `SELECT *` | Select needed columns (covering index possible) |
| N+1 queries from ORM | Join/batch fetch |
| `OFFSET 100000` pagination | **Keyset pagination** `WHERE id > :last ORDER BY id LIMIT 20` |
| OR across columns | `UNION ALL` of indexed queries |
| Stale stats | `ANALYZE`, autovacuum tuning |
| Huge IN lists / big result sets | Temp tables, batching, streaming |

## Process
1. Find slow queries (`pg_stat_statements`, slow query log, APM).
2. `EXPLAIN ANALYZE` with realistic data.
3. Fix the biggest node (time × loops), re-measure.
4. Consider caching or denormalized read models if still too slow.

## Interview questions
<details><summary>Why might the database ignore your index?</summary>Low selectivity makes a sequential scan cheaper, the predicate isn't sargable (function, cast, leading wildcard), or statistics are wrong.</details>
<details><summary>Why is OFFSET pagination slow?</summary>The database must produce and discard all skipped rows; keyset pagination seeks directly using an index.</details>
<details><summary>Hash join vs nested loop?</summary>Nested loop is best when one side is small and the other indexed; hash join builds a hash table on one side for large equality joins.</details>

## Quick recap
- EXPLAIN ANALYZE; compare estimated and actual rows.
- Know scan types and join algorithms.
- Indexes, sargable predicates, keyset pagination, fresh stats.
