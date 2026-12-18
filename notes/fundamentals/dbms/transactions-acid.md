# Transactions & ACID

> A **transaction** groups operations into one logical unit that either fully happens or not at all. Databases guarantee **ACID**: Atomicity, Consistency, Isolation, Durability.

## ACID
| Property | Guarantee | Mechanism |
|---|---|---|
| **Atomicity** | All or nothing | Undo log / rollback, WAL |
| **Consistency** | Constraints hold before and after | PK/FK/CHECK, triggers, app invariants |
| **Isolation** | Concurrent transactions don't see each other's partial work | Locks, MVCC, isolation levels |
| **Durability** | Committed data survives crashes | WAL flushed (fsync) at commit, replication |

## Example: money transfer
```sql
BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;      -- or ROLLBACK on any error
```
A crash between the two updates must not lose ₹500: atomicity.

## Write-Ahead Logging (WAL)
```text
1. Write change records to the WAL (sequential append)
2. COMMIT → fsync WAL → reply "committed"
3. Data pages updated in memory, flushed to disk later (checkpoint)
Crash → on restart: REDO committed changes from WAL, UNDO/ignore uncommitted ones
```
Sequential log writes are much faster than random page writes; WAL also feeds **replication** and **CDC** (Debezium).

## Transaction states
```text
active → partially committed → committed
   ↘ failed → aborted (rolled back)
```

## Savepoints
```sql
BEGIN;
INSERT INTO orders ...;
SAVEPOINT before_coupon;
UPDATE coupons ...;          -- fails
ROLLBACK TO before_coupon;   -- keep the order
COMMIT;
```

## Distributed transactions
Across databases/services: **two-phase commit** (prepare, then commit; blocking if the coordinator dies) or, more commonly in microservices, **sagas** with compensating actions plus the **outbox** pattern.

## Real-world view
Keep transactions short, never wait for user input or remote HTTP calls inside them, and retry on serialization/deadlock errors. `synchronous_commit` and group commit trade a little durability/latency for throughput.

## Practice: transactions in SQL and Java
```sql
BEGIN;
UPDATE account SET balance = balance - 500 WHERE id = 1 AND balance >= 500;
-- check 1 row updated, otherwise ROLLBACK
UPDATE account SET balance = balance + 500 WHERE id = 2;
INSERT INTO ledger(from_id, to_id, amount) VALUES (1, 2, 500);
COMMIT;

-- savepoint: undo part of a transaction
BEGIN;
INSERT INTO orders(customer_id) VALUES (7);
SAVEPOINT before_items;
INSERT INTO order_item(order_id, product_id, qty) VALUES (currval('orders_id_seq'), 99, 1);  -- fails: FK
ROLLBACK TO before_items;
COMMIT;
```
Plain JDBC:
```java
try (Connection c = dataSource.getConnection()) {
    c.setAutoCommit(false);
    try (PreparedStatement debit = c.prepareStatement("UPDATE account SET balance = balance - ? WHERE id = ? AND balance >= ?");
         PreparedStatement credit = c.prepareStatement("UPDATE account SET balance = balance + ? WHERE id = ?")) {
        debit.setLong(1, 500); debit.setLong(2, 1); debit.setLong(3, 500);
        if (debit.executeUpdate() != 1) throw new IllegalStateException("insufficient funds");
        credit.setLong(1, 500); credit.setLong(2, 2);
        credit.executeUpdate();
        c.commit();                       // atomic: both or neither
    } catch (Exception e) {
        c.rollback();
        throw e;
    }
}
```

## Interview questions
<details><summary>How does a database guarantee durability?</summary>It forces the WAL record for the commit to stable storage before acknowledging; after a crash, the WAL is replayed.</details>
<details><summary>Consistency in ACID vs in CAP?</summary>ACID consistency means constraints/invariants hold; CAP consistency means every read sees the latest write (linearizability).</details>
<details><summary>What's the problem with 2PC?</summary>Participants hold locks while waiting for the coordinator; if it crashes after prepare they block. It also couples availability of all participants.</details>

## Quick recap
- ACID: all-or-nothing, valid, isolated, durable.
- WAL makes atomicity and durability fast.
- Short transactions; sagas instead of 2PC across services.
