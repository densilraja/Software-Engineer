# Locking & MVCC

> **Level:** Advanced · Databases run many transactions at once.

## In one line

Databases run many transactions at once.

## Real-life analogy

Think of a lock like the latch on a train washroom door. Only one person enters at a time; the next waits until it clicks open.

## Why it exists

- **Without it:** Without **Locking & MVCC**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Databases run many transactions at once.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**MVCC**

1. **T-write (205)** → **Version v2** (`UPDATE creates new version`): The old version is kept; the row gets an exclusive lock.
2. **T-read** → **Version v1** (`SELECT → 10`): The reader's snapshot predates T205, so it reads v1 without waiting.
3. **T-write2** → **Version v2** (`UPDATE same row → waits`): Writers on the same row still conflict: T-write2 waits for the lock.
4. **T-write (205)** (`COMMIT`): New snapshots now see v2.
5. **VACUUM** → **Version v1** (`no snapshot needs v1`): Old versions are cleaned up later.

**Optimistic lock**

6. **T-write (205)** → **Version v1** (`read stock 10, version 3`): Two admins open the same product.
7. **T-write2** → **Version v1** (`read stock 10, version 3`): No locks are held while they edit.
8. **T-write (205)** → **Version v2** (`UPDATE … WHERE version=3 → 1 row`): First save wins and bumps version to 4.
9. **T-write2** → **Version v2** (`UPDATE … WHERE version=3 → 0 rows`): The version changed: OptimisticLockException.
10. **T-write2** (`reload and retry`): No lost update, and nobody blocked anyone.

## Small example

```java
@Entity class Product { @Id Long id; int stock; @Version long version; }
// UPDATE product SET stock=?, version=version+1 WHERE id=? AND version=?
// 0 rows updated → OptimisticLockException → retry
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Two-Phase Locking (2PL)

```text
growing phase: acquire locks, never release
shrinking phase: release locks, never acquire
Strict 2PL: hold all X locks until commit/abort  → serializable schedules, but deadlocks possible
```

### MVCC

Each update creates a **new row version** tagged with the transaction id; readers see the version valid for their **snapshot**.
```text
row #7: v1 (xmin=100, xmax=205) stock=10
        v2 (xmin=205, xmax=∞)   stock=9
T(snapshot before 205) sees v1; T(after 205 commit) sees v2
```
- **Readers never block writers and writers never block readers.**
- Writers to the same row still conflict (row lock or serialization error).
- Old versions need cleanup: PostgreSQL **VACUUM**, InnoDB purge of undo logs. Long-running transactions prevent cleanup → table bloat.

### Pessimistic vs optimistic

| | Pessimistic | Optimistic |
|---|---|---|
| How | Lock first (`FOR UPDATE`) | Check version at write time |
| Best when | High contention, conflicts likely | Conflicts rare, short edits |
| Cost | Waiting, deadlocks | Retries on conflict |

```sql
-- job queue with no double-processing
SELECT id FROM jobs WHERE status='READY' ORDER BY id
FOR UPDATE SKIP LOCKED LIMIT 10;
```

### Lock commands to practise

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

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- **Readers never block writers and writers never block readers.**
- S/X locks and strict 2PL give serializability with deadlock risk.
- Skipping the basics of **Locking & MVCC** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>How does MVCC let readers avoid blocking?</summary>
Readers read the row version visible to their snapshot instead of waiting for the writer's lock; the writer creates a new version.
</details>

<details><summary>When prefer optimistic locking?</summary>
When conflicts are rare and transactions short, e.g. editing user profiles; it avoids holding locks while users think.
</details>

<details><summary>What does SKIP LOCKED do?</summary>
Skips rows locked by other transactions, letting many workers pull different rows from a queue table concurrently.
</details>

## Quick revision

- **What it is:** Databases run many transactions at once.
- S/X locks and strict 2PL give serializability with deadlock risk.
- MVCC: versions per write, snapshots per read, needs vacuum.
- Pessimistic for hot rows, optimistic for rare conflicts.
- **Readers never block writers and writers never block readers.**

<details><summary>Quick comparison table (extra reference)</summary>

| Lock | Allows others to… | Taken by |
|---|---|---|
| Shared (S) | read, not write | `SELECT … FOR SHARE` |
| Exclusive (X) | nothing | UPDATE, DELETE, `SELECT … FOR UPDATE` |
| Intention locks | - | Table-level markers for row locks |
| Gap / next-key (InnoDB) | - | Prevent inserts in a range (phantoms) |

</details>
