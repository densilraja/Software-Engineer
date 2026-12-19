# DBMS & SQL

> **Level:** Beginner · design sound schemas, write correct SQL, explain indexes, transactions and isolation, and choose between SQL and NoSQL.

## In one line

design sound schemas, write correct SQL, explain indexes, transactions and isolation, and choose between SQL and NoSQL.

## Real-life analogy

A database is like a bank's master ledger, except ten thousand clerks can search it at once and it never loses a page even if the power cuts.

## Why it exists

- **Without it:** Without **DBMS & SQL**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** design sound schemas, write correct SQL, explain indexes, transactions and isolation, and choose between SQL and NoSQL.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**SELECT with an index**

1. **Application** → **Parser** (`SELECT * FROM users WHERE email=?`): A prepared statement arrives.
2. **Parser** → **Optimizer** (`query tree`): Syntax and names are checked, then the tree is handed to the planner.
3. **Optimizer** (`Index Scan cost=8 vs Seq Scan cost=1840`): The cost-based optimizer uses table statistics.
4. **Optimizer** → **Executor** (`plan`): The executor runs the chosen plan.
5. **Executor** → **B+ tree index** (`search 'a@x.com'`): B+ tree lookup: root → internal → leaf in O(log n), usually 3–4 page reads for millions of rows.
6. **B+ tree index** → **Buffer pool** (`page 9131?`): Pages are read through the buffer pool.
7. **Data files** → **Buffer pool** (`load page`): On a miss the page is read from disk and cached (LRU-ish eviction).
8. **Buffer pool** → **Executor** (`row`): The leaf entry points to the row (heap TID in Postgres, primary key in InnoDB).
9. **Executor** → **Application** (`1 row`): Result set is returned.

**UPDATE + COMMIT**

10. **Application** → **Lock / MVCC** (`BEGIN; UPDATE accounts…`): A transaction starts.
11. **Lock / MVCC** → **Buffer pool** (`modify page`): The change is made to the page in memory only, which makes it a dirty page.
12. **Buffer pool** → **WAL / redo log** (`redo record`): Write-ahead logging: the log record describing the change must hit disk before the data page does.
13. **Application** → **WAL / redo log** (`COMMIT`): On commit, the WAL is fsync'ed.
14. **WAL / redo log** → **Application** (`committed`): The client gets success even though the data file has not been updated yet.
15. **Buffer pool** → **Data files** (`checkpoint flush`): Later a checkpoint writes dirty pages in the background.

## Small example

```sql
-- Pessimistic: lock the row
BEGIN;
SELECT balance FROM accounts WHERE id = 1 FOR UPDATE;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
COMMIT;

-- Optimistic: version column, retry on conflict
UPDATE accounts SET balance = 900, version = version + 1
WHERE id = 1 AND version = 7;   -- 0 rows updated → someone else won, retry
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### 4. SQL you must be fluent in

```sql
-- Joins
SELECT o.id, c.name, o.total
FROM orders o
JOIN customers c ON c.id = o.customer_id           -- INNER: only matches
LEFT JOIN refunds r ON r.order_id = o.id            -- LEFT: keep all orders
WHERE o.created_at >= DATE '2026-01-01';

-- Aggregation: WHERE filters rows, HAVING filters groups
SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent
FROM orders
GROUP BY customer_id
HAVING SUM(total) > 10000
ORDER BY spent DESC
LIMIT 10;

-- Second highest salary
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Window functions: top earner per department
SELECT * FROM (
  SELECT e.*, DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
  FROM employees e
) t WHERE rnk = 1;

-- Running total
SELECT day, revenue,
       SUM(revenue) OVER (ORDER BY day) AS running_total
FROM daily_sales;

-- Find duplicates
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;

-- CTE
WITH recent AS (
  SELECT * FROM orders WHERE created_at > now() - interval '7 days'
)
SELECT status, COUNT(*) FROM recent GROUP BY status;
```
- Logical order of evaluation: `FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`.
- `ROW_NUMBER` (1,2,3), `RANK` (1,1,3), `DENSE_RANK` (1,1,2).
- `UNION` removes duplicates, `UNION ALL` doesn't (faster).
- `DELETE` (row by row, rollback-able, WHERE) vs `TRUNCATE` (fast, resets, minimal logging) vs `DROP` (removes table).

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Costs: slower writes, more storage. Don't index low-cardinality columns alone (e.g. boolean).
- Skipping the basics of **DBMS & SQL** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **DBMS & SQL** locally.

## Interview corner

<details><summary>Why B+ trees instead of binary trees or hash tables?</summary>
High fan-out means very shallow trees (3–4 levels for millions of rows) matching disk pages, and linked leaves make range queries and ORDER BY cheap. Hash indexes can't do ranges.
</details>

<details><summary>Clustered vs non-clustered index?</summary>
Clustered: rows physically stored in key order, only one. Non-clustered: separate structure pointing to rows, many allowed.
</details>

<details><summary>When would an index not be used?</summary>
Low selectivity, functions on the column, leading wildcard LIKE, implicit type casts, OR across different columns, or the optimizer estimating a full scan is cheaper.
</details>

<details><summary>How do you prevent a lost update?</summary>
SELECT … FOR UPDATE, optimistic locking with a version column, atomic updates (SET x = x - 1), or Serializable isolation.
</details>

<details><summary>What is the N+1 query problem?</summary>
Fetching N parents then querying children one parent at a time. Use joins or batch IN queries.
</details>

## Quick revision

- **What it is:** design sound schemas, write correct SQL, explain indexes, transactions and isolation, and choose between SQL and NoSQL.
- **DBMS** manages storage, querying, concurrency, recovery and security. **RDBMS** stores data in tables (relations) with keys and constraints.
- Constraints: `NOT NULL`, `UNIQUE`, `CHECK`, `PRIMARY KEY`, `FOREIGN KEY … ON DELETE CASCADE`.
- Logical order of evaluation: `FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`.
- `ROW_NUMBER` (1,2,3), `RANK` (1,1,3), `DENSE_RANK` (1,1,2).

<details><summary>Quick comparison table (extra reference)</summary>

| Property | Meaning | Implemented by |
|---|---|---|
| **Atomicity** | All or nothing | Undo log / rollback |
| **Consistency** | Constraints hold before and after | Constraints, triggers, app rules |
| **Isolation** | Concurrent transactions don't interfere | Locks, MVCC |
| **Durability** | Committed data survives crashes | Write-ahead log (WAL / redo log) fsync on commit |

</details>
