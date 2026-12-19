# Isolation Levels

> **Level:** Advanced · Full isolation (serializability) is expensive, so SQL defines weaker isolation levels that allow certain read anomalies in exchange for concurrency.

## In one line

Full isolation (serializability) is expensive, so SQL defines weaker isolation levels that allow certain read anomalies in exchange for concurrency.

## Real-life analogy

Isolation levels are like curtains between hospital beds. More curtain means more privacy (no weird half-finished reads), but slightly slower movement for the nurse.

## Why it exists

- **Without it:** Without **Isolation Levels**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Full isolation (serializability) is expensive, so SQL defines weaker isolation levels that allow certain read anomalies in exchange for concurrency.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Read Committed**

1. **T1 (report)** → **acc #1** (`SELECT → 1000`): T1 reads the committed value.
2. **T2 (payment)** → **Uncommitted 500** (`UPDATE → 500 (not committed)`): T2 changes the row.
3. **T1 (report)** → **acc #1** (`SELECT → 1000`): No dirty read: T1 can't see uncommitted data.
4. **T2 (payment)** → **acc #1** (`COMMIT`): T2's change becomes visible.
5. **T1 (report)** → **acc #1** (`SELECT → 500`): Non-repeatable read: the same row changed inside T1.

**Repeatable Read**

6. **T1 (report)** → **T1 snapshot** (`first read: snapshot`): T1 gets one snapshot for the whole transaction (MVCC).
7. **T2 (payment)** → **acc #1** (`UPDATE 500; COMMIT`): T2 commits a new row version.
8. **T1 (report)** → **T1 snapshot** (`SELECT → 1000`): T1 keeps seeing its snapshot: a consistent report.
9. **T1 (report)** → **acc #1** (`UPDATE same row?`): If T1 tries to update the row T2 changed, PostgreSQL raises a serialization failure and T1 must retry.

## Small example

```sql
-- T1                                  -- T2
BEGIN;
SELECT balance FROM acc WHERE id=1;   -- 1000
                                       UPDATE acc SET balance=500 WHERE id=1; COMMIT;
SELECT balance FROM acc WHERE id=1;   -- 500  (changed within T1)
COMMIT;
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Preventing lost updates

```sql
-- pessimistic
SELECT stock FROM products WHERE id = 7 FOR UPDATE;
-- atomic update
UPDATE products SET stock = stock - 1 WHERE id = 7 AND stock > 0;
-- optimistic
UPDATE products SET stock = 9, version = 4 WHERE id = 7 AND version = 3;   -- 0 rows → retry
```

### Try it: two psql sessions

```sql
-- see / set the level
SHOW transaction_isolation;                                   -- PostgreSQL (default: read committed)
SELECT @@transaction_isolation;                               -- MySQL (default: REPEATABLE-READ)
BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;

-- Non-repeatable read demo at READ COMMITTED
-- Session A                                   -- Session B
BEGIN;
SELECT balance FROM account WHERE id = 1;      -- 1000
                                               BEGIN; UPDATE account SET balance = 500 WHERE id = 1; COMMIT;
SELECT balance FROM account WHERE id = 1;      -- 500 (changed inside A's transaction!)
COMMIT;

-- Same at REPEATABLE READ: A's second SELECT still returns 1000 (snapshot).
-- SERIALIZABLE: if A then writes based on the stale value, PostgreSQL aborts with
-- ERROR: could not serialize access due to concurrent update  → retry the transaction
```
Spring: `@Transactional(isolation = Isolation.REPEATABLE_READ)`.

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **Isolation Levels** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Isolation Levels** locally.
- Copying a snippet from the internet without checking how **Isolation Levels** behaves under real production load.

## Interview corner

<details><summary>Non-repeatable read vs phantom?</summary>
Non-repeatable: the same row's values change. Phantom: the set of rows matching a condition changes.
</details>

<details><summary>What is write skew?</summary>
Two transactions read the same data, each updates a different row based on it, and together they violate a constraint. Snapshot isolation allows it; serializable prevents it.
</details>

<details><summary>Why not always use Serializable?</summary>
More aborts/locking and lower throughput; apps must retry failed transactions.
</details>

## Quick revision

- **What it is:** Full isolation (serializability) is expensive, so SQL defines weaker isolation levels that allow certain read anomalies in exchange for concurrency.
- Anomalies: dirty, non-repeatable, phantom, lost update, write skew.
- RU < RC < RR < Serializable.
- Know your database's actual behaviour and default.
- **PostgreSQL**: default Read Committed; Repeatable Read is snapshot isolation (no phantoms, but write skew possible); Serializable uses SSI (detects conflicts and aborts).

<details><summary>Quick comparison table (extra reference)</summary>

| Anomaly | What happens |
|---|---|
| **Dirty read** | T1 reads T2's **uncommitted** change, then T2 rolls back |
| **Non-repeatable read** | T1 reads a row twice and gets different values because T2 committed an update in between |
| **Phantom read** | T1 re-runs a range query and sees new/removed rows inserted by T2 |
| **Lost update** | Two transactions read-modify-write the same row; one overwrite is lost |
| **Write skew** | Two transactions read overlapping data and update different rows, jointly breaking an invariant (both doctors go off call) |

</details>
