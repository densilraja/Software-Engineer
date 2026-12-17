# DBMS & SQL

> **Goal:** design sound schemas, write correct SQL, explain indexes, transactions and isolation, and choose between SQL and NoSQL.

## 1. Core ideas
- **DBMS** manages storage, querying, concurrency, recovery and security. **RDBMS** stores data in tables (relations) with keys and constraints.
- **Keys:** super key ⊇ candidate key (minimal) → one chosen as **primary key**; **foreign key** references another table's key; **composite key** spans columns; **surrogate key** is generated (id), **natural key** comes from the domain (email).
- Constraints: `NOT NULL`, `UNIQUE`, `CHECK`, `PRIMARY KEY`, `FOREIGN KEY … ON DELETE CASCADE`.

## 2. ACID
| Property | Meaning | Implemented by |
|---|---|---|
| **Atomicity** | All or nothing | Undo log / rollback |
| **Consistency** | Constraints hold before and after | Constraints, triggers, app rules |
| **Isolation** | Concurrent transactions don't interfere | Locks, MVCC |
| **Durability** | Committed data survives crashes | Write-ahead log (WAL / redo log) fsync on commit |

## 3. Normalization
| Form | Rule | Removes |
|---|---|---|
| 1NF | Atomic values, no repeating groups | Lists in a column |
| 2NF | 1NF + no partial dependency on part of a composite key | Redundancy in composite-key tables |
| 3NF | 2NF + no transitive dependency (non-key → non-key) | e.g. `zip → city` stored in `orders` |
| BCNF | Every determinant is a candidate key | Remaining anomalies |

Normalization prevents **insert, update and delete anomalies**. **Denormalize** deliberately for read performance (reporting tables, caches), knowing you must keep copies in sync.

## 4. SQL you must be fluent in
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

## 5. Indexes
- Most indexes are **B+ trees**: sorted keys, all values in linked leaf nodes → fast equality **and** range scans, O(log n) with very few page reads.
- **Hash index:** equality only. **GIN/full-text**, **GiST/spatial**, **bitmap** (analytics) exist for special cases.
- **Clustered index** (InnoDB primary key): the table rows *are* stored in index order; one per table. **Secondary indexes** store the key → primary key (InnoDB) or row pointer (Postgres).
- **Composite index `(a, b, c)`** follows the **leftmost-prefix rule**: usable for `a`, `a,b`, `a,b,c`, not for `b` alone. Put equality columns first, range column last.
- **Covering index:** contains every column the query needs → index-only scan.
- Costs: slower writes, more storage. Don't index low-cardinality columns alone (e.g. boolean).
- Indexes are skipped when you wrap the column in a function (`WHERE LOWER(email)=…` needs an expression index), use leading wildcards (`LIKE '%abc'`), or mismatch types.
- Always check with `EXPLAIN ANALYZE`.

## 6. Transactions and isolation
### Read anomalies
| Anomaly | Example |
|---|---|
| Dirty read | Read another transaction's uncommitted change |
| Non-repeatable read | Same row read twice gives different values |
| Phantom read | Same range query returns new rows |
| Lost update | Two read-modify-write cycles overwrite each other |
| Write skew | Two transactions each check a condition, then both write, breaking it |

| Isolation level | Dirty | Non-repeatable | Phantom |
|---|---|---|---|
| Read Uncommitted | possible | possible | possible |
| Read Committed (Postgres default) | — | possible | possible |
| Repeatable Read (MySQL default) | — | — | possible* |
| Serializable | — | — | — |

\* InnoDB uses gap/next-key locks to prevent most phantoms; Postgres RR is snapshot isolation.

### MVCC
Writers create new row versions instead of overwriting; each transaction reads a **snapshot**, so **readers don't block writers**. Old versions are cleaned by VACUUM (Postgres) or purge (InnoDB).

### Locking strategies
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

### Deadlocks
Two transactions lock rows in opposite order. The DB detects the cycle and aborts one. Prevent by touching rows in a consistent order and keeping transactions short.

## 7. Scaling databases
- **Vertical scaling** first (bigger box), then **read replicas** (async replication → replication lag).
- **Connection pooling** (HikariCP, PgBouncer).
- **Partitioning:** split a big table by range/list/hash inside one DB.
- **Sharding:** split data across DBs by a shard key (user_id). Hard parts: cross-shard joins/transactions, resharding (use consistent hashing), hot shards.
- **Caching** in front (Redis).

## 8. SQL vs NoSQL
| Type | Examples | Good for |
|---|---|---|
| Relational | PostgreSQL, MySQL | Transactions, joins, strong consistency, evolving queries |
| Key-value | Redis, DynamoDB | Simple lookups at huge scale |
| Document | MongoDB | Flexible JSON documents, aggregate-oriented data |
| Wide-column | Cassandra, HBase | Massive write throughput, time series |
| Graph | Neo4j | Relationship traversal (social, fraud) |
| Search | Elasticsearch | Full-text search, log analytics |

**Choose SQL by default** unless you have a clear access pattern that a NoSQL model fits better, or scale needs beyond a sharded RDBMS.

## 9. Real-world workflow (matches the animation)
Query → parser → optimizer chooses a plan using statistics → executor walks the B+ tree → pages come from the buffer pool (or disk) → rows returned. For writes: lock/MVCC version → modify page in memory → WAL record → fsync WAL at COMMIT → page flushed later at checkpoint. After a crash, WAL replay restores committed work.

## 10. Interview questions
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
<details><summary>Explain WAL.</summary>
Changes are first appended to a sequential log and flushed at commit, so data pages can be written lazily; the log is replayed after a crash.
</details>

## Resources
- *Database System Concepts* (Silberschatz), use-the-index-luke.com, *Designing Data-Intensive Applications* (Kleppmann)
