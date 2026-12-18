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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Application** → **Parser** (`SELECT * FROM users WHERE email=?`): A prepared statement arrives.
2. **Parser** → **Optimizer** (`query tree`): Syntax and names are checked, then the tree is handed to the planner.
3. **Optimizer** (`Index Scan cost=8 vs Seq Scan cost=1840`): The cost-based optimizer uses table statistics.
4. **Optimizer** → **Executor** (`plan`): The executor runs the chosen plan.
5. **Executor** → **B+ tree index** (`search 'a@x.com'`): B+ tree lookup: root → internal → leaf in O(log n), usually 3–4 page reads for millions of rows.
6. **B+ tree index** → **Buffer pool** (`page 9131?`): Pages are read through the buffer pool.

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
