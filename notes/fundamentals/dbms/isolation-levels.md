# Isolation Levels

> Full isolation (serializability) is expensive, so SQL defines weaker **isolation levels** that allow certain **read anomalies** in exchange for concurrency. Knowing which anomalies each level permits helps avoid subtle bugs.

## Anomalies
| Anomaly | What happens |
|---|---|
| **Dirty read** | T1 reads T2's **uncommitted** change, then T2 rolls back |
| **Non-repeatable read** | T1 reads a row twice and gets different values because T2 committed an update in between |
| **Phantom read** | T1 re-runs a range query and sees new/removed rows inserted by T2 |
| **Lost update** | Two transactions read-modify-write the same row; one overwrite is lost |
| **Write skew** | Two transactions read overlapping data and update different rows, jointly breaking an invariant (both doctors go off call) |

## Standard levels
| Level | Dirty | Non-repeatable | Phantom |
|---|---|---|---|
| Read Uncommitted | possible | possible | possible |
| **Read Committed** | ✗ | possible | possible |
| **Repeatable Read** | ✗ | ✗ | possible (standard) |
| **Serializable** | ✗ | ✗ | ✗ |

Real databases differ:
- **PostgreSQL**: default Read Committed; Repeatable Read is snapshot isolation (no phantoms, but write skew possible); Serializable uses SSI (detects conflicts and aborts).
- **MySQL InnoDB**: default Repeatable Read with MVCC snapshots and gap/next-key locks.
- Oracle: Read Committed default; "Serializable" is snapshot isolation.

## Example: non-repeatable read under Read Committed
```sql
-- T1                                  -- T2
BEGIN;
SELECT balance FROM acc WHERE id=1;   -- 1000
                                       UPDATE acc SET balance=500 WHERE id=1; COMMIT;
SELECT balance FROM acc WHERE id=1;   -- 500  (changed within T1)
COMMIT;
```

## Preventing lost updates
```sql
-- pessimistic
SELECT stock FROM products WHERE id = 7 FOR UPDATE;
-- atomic update
UPDATE products SET stock = stock - 1 WHERE id = 7 AND stock > 0;
-- optimistic
UPDATE products SET stock = 9, version = 4 WHERE id = 7 AND version = 3;   -- 0 rows → retry
```

## Choosing
Read Committed + atomic updates/optimistic locking for most OLTP; Repeatable Read for consistent reports; Serializable for complex invariants (with retry logic for serialization failures).

## Try it: two psql sessions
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

## Interview questions
<details><summary>Non-repeatable read vs phantom?</summary>Non-repeatable: the same row's values change. Phantom: the set of rows matching a condition changes.</details>
<details><summary>What is write skew?</summary>Two transactions read the same data, each updates a different row based on it, and together they violate a constraint. Snapshot isolation allows it; serializable prevents it.</details>
<details><summary>Why not always use Serializable?</summary>More aborts/locking and lower throughput; apps must retry failed transactions.</details>

## Quick recap
- Anomalies: dirty, non-repeatable, phantom, lost update, write skew.
- RU < RC < RR < Serializable.
- Know your database's actual behaviour and default.
