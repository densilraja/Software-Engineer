# Indexing & B+ Trees

> An **index** is a separate sorted data structure that lets the database find rows without scanning the whole table, much like a book's index. Most relational indexes are **B+ trees**; the trade-off is extra storage and slower writes.

## B+ tree
```text
                 [ 50 | 100 ]                ← root (in memory)
          /           |            \
   [10|20|30]    [60|70|80]    [120|150]     ← internal nodes: keys only
     ↓  ↓  ↓       ↓ …            ↓
   leaves: (key → row pointer / ctid) … linked left-to-right for range scans
```
- High fan-out (hundreds of keys per 8 KB page) → **3–4 levels** for millions/billions of rows.
- Lookup: O(log n) page reads; range scan: find start leaf, follow links.
- Inserts may split pages; deletes may merge.

## Types
| Index | Use |
|---|---|
| **B-tree** (default) | Equality and range (`=, <, >, BETWEEN, LIKE 'abc%'`, ORDER BY) |
| Hash | Equality only |
| **Composite** `(a, b)` | Queries filtering on `a`, or `a` and `b` (**leftmost prefix**) |
| Unique | Also enforces uniqueness |
| **Covering** (`INCLUDE`) | All needed columns in the index → index-only scan |
| Partial | `WHERE status = 'PENDING'` subset |
| GIN / GiST | Full-text, JSONB, arrays, geo |
| Clustered | Table rows stored in index order (InnoDB PK, SQL Server) |

## Composite index order
```sql
CREATE INDEX idx_orders_cust_date ON orders (customer_id, placed_at DESC);
-- ✓ WHERE customer_id = 42
-- ✓ WHERE customer_id = 42 AND placed_at > now() - interval '30 days' ORDER BY placed_at DESC
-- ✗ WHERE placed_at > ...            (skips leftmost column)
```
Rule of thumb: equality columns first, then range/sort columns.

## When indexes aren't used
- Function on the column: `WHERE lower(email) = ...` (create an expression index).
- Leading wildcard `LIKE '%abc'`.
- Low selectivity (e.g. boolean): a full scan is cheaper.
- Implicit type casts; OR across different columns; stale statistics.

## Costs
Every INSERT/UPDATE/DELETE updates every index; more indexes = slower writes, more memory. Remove unused ones (`pg_stat_user_indexes`).

## Real-world view
Index the columns used in WHERE, JOIN and ORDER BY of hot queries, verify with `EXPLAIN ANALYZE`, and use `CREATE INDEX CONCURRENTLY` in production to avoid locking writes.

## Index commands and practice
```sql
CREATE INDEX idx_orders_customer ON orders(customer_id);                      -- B-tree
CREATE INDEX idx_orders_cust_created ON orders(customer_id, created_at DESC);  -- composite
CREATE UNIQUE INDEX uq_customer_email ON customer(lower(email));               -- expression + unique
CREATE INDEX idx_orders_open ON orders(created_at) WHERE status = 'NEW';      -- partial
CREATE INDEX idx_orders_cover ON orders(customer_id) INCLUDE (amount_paise);   -- covering (PostgreSQL)
CREATE INDEX CONCURRENTLY idx_big ON events(user_id);                         -- no write lock (PostgreSQL)
DROP INDEX idx_big;

-- does my query use the index?
EXPLAIN ANALYZE
SELECT id, amount_paise FROM orders WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 10;
--  Index Scan using idx_orders_cust_created …  (good)   vs   Seq Scan on orders … (bad)

-- list indexes
SELECT indexname, indexdef FROM pg_indexes WHERE tablename = 'orders';   -- PostgreSQL
SHOW INDEX FROM orders;                                                    -- MySQL

-- unused indexes (PostgreSQL)
SELECT relname, indexrelname, idx_scan FROM pg_stat_user_indexes WHERE idx_scan = 0;
```

## Interview questions
<details><summary>Why B+ trees and not binary trees?</summary>B+ trees have huge fan-out so the tree is shallow and each node is one disk page; leaves are linked for range scans.</details>
<details><summary>What is the leftmost prefix rule?</summary>A composite index on (a, b, c) helps queries on a, (a, b) or (a, b, c), but not on b or c alone.</details>
<details><summary>Clustered vs non-clustered index?</summary>Clustered stores the table rows themselves in index order (one per table); non-clustered stores keys plus pointers to rows.</details>

## Quick recap
- B+ tree: shallow, sorted, linked leaves.
- Composite index order matters; covering indexes avoid table lookups.
- Indexes speed reads and slow writes; verify with EXPLAIN.
