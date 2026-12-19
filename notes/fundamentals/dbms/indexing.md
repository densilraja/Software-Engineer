# Indexing & B+ Trees

> **Level:** Intermediate · An index is a separate sorted data structure that lets the database find rows without scanning the whole table, much like a book's index.

## In one line

An index is a separate sorted data structure that lets the database find rows without scanning the whole table, much like a book's index.

## Real-life analogy

A database index is the alphabetical index at the back of a textbook. Instead of flipping through 600 pages to find 'Deadlock', you jump straight to page 312.

## Why it exists

- **Without it:** Without **Indexing & B+ Trees**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** An index is a separate sorted data structure that lets the database find rows without scanning the whole table, much like a book's index.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**No index**

1. **Query** → **Planner** (`plan?`): Without an index the only option is a sequential scan.
2. **Planner** → **Table (heap)** (`Seq Scan`): Read all 120,000 pages and test every row.
3. **Table (heap)** (`~2 s, heavy I/O`): Fine for small tables, terrible for hot queries on big ones.

**B+ tree index**

4. **Query** → **Planner** (`idx_orders_customer exists`): The planner estimates few matching rows: an index scan is cheaper.
5. **Planner** → **Root page** (`42 < 50 → go left`): Root page is almost always cached in memory.
6. **Root page** → **Internal page** (`30 ≤ 42 < 45`): One page read per level.
7. **Internal page** → **Leaf page** (`find key 42`): Leaves hold keys and row pointers, linked for range scans.
8. **Leaf page** → **Table (heap)** (`fetch page 812`): About 4 page reads instead of 120,000.

## Small example

```sql
CREATE INDEX idx_orders_cust_date ON orders (customer_id, placed_at DESC);
-- ✓ WHERE customer_id = 42
-- ✓ WHERE customer_id = 42 AND placed_at > now() - interval '30 days' ORDER BY placed_at DESC
-- ✗ WHERE placed_at > ...            (skips leftmost column)
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### B+ tree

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

### Index commands and practice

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

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Composite index order matters; covering indexes avoid table lookups.
- Indexes speed reads and slow writes; verify with EXPLAIN.
- Skipping the basics of **Indexing & B+ Trees** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why B+ trees and not binary trees?</summary>
B+ trees have huge fan-out so the tree is shallow and each node is one disk page; leaves are linked for range scans.
</details>

<details><summary>What is the leftmost prefix rule?</summary>
A composite index on (a, b, c) helps queries on a, (a, b) or (a, b, c), but not on b or c alone.
</details>

<details><summary>Clustered vs non-clustered index?</summary>
Clustered stores the table rows themselves in index order (one per table); non-clustered stores keys plus pointers to rows.
</details>

## Quick revision

- **What it is:** An index is a separate sorted data structure that lets the database find rows without scanning the whole table, much like a book's index.
- B+ tree: shallow, sorted, linked leaves.
- Composite index order matters; covering indexes avoid table lookups.
- Indexes speed reads and slow writes; verify with EXPLAIN.
- High fan-out (hundreds of keys per 8 KB page) → **3–4 levels** for millions/billions of rows.

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
