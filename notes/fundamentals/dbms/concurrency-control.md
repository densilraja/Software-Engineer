# Locking & MVCC

> Databases run many transactions at once. **Concurrency control** keeps results correct, using **locks** (pessimistic), **version checks** (optimistic), and **MVCC** (multiple row versions so readers don't block writers).

## Lock types
| Lock | Allows others to… | Taken by |
|---|---|---|
| Shared (S) | read, not write | `SELECT … FOR SHARE` |
| Exclusive (X) | nothing | UPDATE, DELETE, `SELECT … FOR UPDATE` |
| Intention locks | — | Table-level markers for row locks |
| Gap / next-key (InnoDB) | — | Prevent inserts in a range (phantoms) |

Compatibility: S+S ok, S+X wait, X+X wait.

## Two-Phase Locking (2PL)
```text
growing phase: acquire locks, never release
shrinking phase: release locks, never acquire
Strict 2PL: hold all X locks until commit/abort  → serializable schedules, but deadlocks possible
```

## MVCC
Each update creates a **new row version** tagged with the transaction id; readers see the version valid for their **snapshot**.
```text
row #7: v1 (xmin=100, xmax=205) stock=10
        v2 (xmin=205, xmax=∞)   stock=9
T(snapshot before 205) sees v1; T(after 205 commit) sees v2
```
- **Readers never block writers and writers never block readers.**
- Writers to the same row still conflict (row lock or serialization error).
- Old versions need cleanup: PostgreSQL **VACUUM**, InnoDB purge of undo logs. Long-running transactions prevent cleanup → table bloat.

## Pessimistic vs optimistic
| | Pessimistic | Optimistic |
|---|---|---|
| How | Lock first (`FOR UPDATE`) | Check version at write time |
| Best when | High contention, conflicts likely | Conflicts rare, short edits |
| Cost | Waiting, deadlocks | Retries on conflict |

```java
@Entity class Product { @Id Long id; int stock; @Version long version; }
// UPDATE product SET stock=?, version=version+1 WHERE id=? AND version=?
// 0 rows updated → OptimisticLockException → retry
```

```sql
-- job queue with no double-processing
SELECT id FROM jobs WHERE status='READY' ORDER BY id
FOR UPDATE SKIP LOCKED LIMIT 10;
```

## Real-world view
Inventory decrement with atomic `UPDATE … WHERE stock > 0`; admin edits with `@Version`; worker queues with `SKIP LOCKED`; monitoring of lock waits (`pg_locks`, `pg_stat_activity`) and long transactions.

## Lock commands to practise
```sql
SELECT * FROM seat WHERE id = 12 FOR UPDATE;                 -- exclusive row lock
SELECT * FROM seat WHERE id = 12 FOR UPDATE NOWAIT;          -- fail immediately if locked
SELECT * FROM job WHERE status = 'NEW' ORDER BY id LIMIT 10 FOR UPDATE SKIP LOCKED;  -- queue workers
SELECT * FROM product WHERE id = 42 FOR SHARE;               -- shared lock
LOCK TABLE inventory IN SHARE ROW EXCLUSIVE MODE;            -- table lock (rarely needed)
SET lock_timeout = '3s';

-- who is blocking whom? (PostgreSQL)
SELECT pid, pg_blocking_pids(pid) AS blocked_by, state, query
FROM pg_stat_activity WHERE cardinality(pg_blocking_pids(pid)) > 0;
SELECT pg_cancel_backend(12345);     -- cancel a query   (pg_terminate_backend to kill the session)

-- MySQL
SHOW ENGINE INNODB STATUS;           -- latest deadlock details
SELECT * FROM performance_schema.data_locks;
```

## Interview questions
<details><summary>How does MVCC let readers avoid blocking?</summary>Readers read the row version visible to their snapshot instead of waiting for the writer's lock; the writer creates a new version.</details>
<details><summary>When prefer optimistic locking?</summary>When conflicts are rare and transactions short, e.g. editing user profiles; it avoids holding locks while users think.</details>
<details><summary>What does SKIP LOCKED do?</summary>Skips rows locked by other transactions, letting many workers pull different rows from a queue table concurrently.</details>

## Quick recap
- S/X locks and strict 2PL give serializability with deadlock risk.
- MVCC: versions per write, snapshots per read, needs vacuum.
- Pessimistic for hot rows, optimistic for rare conflicts.
