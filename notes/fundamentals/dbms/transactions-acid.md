# Transactions & ACID

> **Level:** Intermediate · A transaction groups operations into one logical unit that either fully happens or not at all.

## In one line

A transaction groups operations into one logical unit that either fully happens or not at all.

## Real-life analogy

ACID is the promise of an ATM withdrawal. If the power dies halfway through counting cash, your bank balance rolls back: you never lose money without getting notes.

## Why it exists

- **Without it:** Without **Transactions & ACID**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A transaction groups operations into one logical unit that either fully happens or not at all.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Commit**

1. **Wallet service** → **DB engine** (`BEGIN; debit #1 −500`): Changes are made in memory (buffer pool).
2. **DB engine** → **WAL** (`log: #1 balance 1500→1000`): Each change is described in the write-ahead log first.
3. **Wallet service** → **DB engine** (`credit #2 +500`): Second update.
4. **DB engine** → **WAL** (`log: #2 200→700, COMMIT`): The commit record is appended.
5. **WAL** → **Disk (fsync)** (`fsync`): Only the sequential log must reach disk before replying: fast and durable.
6. **DB engine** → **Wallet service** (`COMMIT ok`): Data pages are written lazily later (checkpoint).
7. **DB engine** → **Data pages** (`checkpoint flush`): Dirty pages go to disk in the background.

**Crash mid-transfer**

8. **Wallet service** → **DB engine** (`debit #1 −500`): First update logged.
9. **DB engine** (`💥 power loss before COMMIT`): The credit never happened.
10. **Disk (fsync)** → **DB engine** (`restart: read WAL`): Recovery scans the log.
11. **WAL** (`no COMMIT record for tx`): The transaction is incomplete.
12. **DB engine** → **Data pages** (`undo debit`): Atomicity: account #1 is back to 1500.

## Small example

```sql
-- Minimal example: Transactions & ACID
BEGIN;
INSERT INTO orders ...;
SAVEPOINT before_coupon;
UPDATE coupons ...;          -- fails
ROLLBACK TO before_coupon;   -- keep the order
COMMIT;
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Example: money transfer

```sql
BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;      -- or ROLLBACK on any error
```
A crash between the two updates must not lose ₹500: atomicity.

### Write-Ahead Logging (WAL)

```text
1. Write change records to the WAL (sequential append)
2. COMMIT → fsync WAL → reply "committed"
3. Data pages updated in memory, flushed to disk later (checkpoint)
Crash → on restart: REDO committed changes from WAL, UNDO/ignore uncommitted ones
```
Sequential log writes are much faster than random page writes; WAL also feeds **replication** and **CDC** (Debezium).

### Transaction states

```text
active → partially committed → committed
   ↘ failed → aborted (rolled back)
```

### Practice: transactions in SQL and Java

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

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Short transactions; sagas instead of 2PC across services.
- Skipping the basics of **Transactions & ACID** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Transactions & ACID** locally.

## Interview corner

<details><summary>How does a database guarantee durability?</summary>
It forces the WAL record for the commit to stable storage before acknowledging; after a crash, the WAL is replayed.
</details>

<details><summary>Consistency in ACID vs in CAP?</summary>
ACID consistency means constraints/invariants hold; CAP consistency means every read sees the latest write (linearizability).
</details>

<details><summary>What's the problem with 2PC?</summary>
Participants hold locks while waiting for the coordinator; if it crashes after prepare they block. It also couples availability of all participants.
</details>

## Quick revision

- **What it is:** A transaction groups operations into one logical unit that either fully happens or not at all.
- ACID: all-or-nothing, valid, isolated, durable.
- WAL makes atomicity and durability fast.
- Short transactions; sagas instead of 2PC across services.
- **Watch out:** Short transactions; sagas instead of 2PC across services.

<details><summary>Quick comparison table (extra reference)</summary>

| Property | Guarantee | Mechanism |
|---|---|---|
| **Atomicity** | All or nothing | Undo log / rollback, WAL |
| **Consistency** | Constraints hold before and after | PK/FK/CHECK, triggers, app invariants |
| **Isolation** | Concurrent transactions don't see each other's partial work | Locks, MVCC, isolation levels |
| **Durability** | Committed data survives crashes | WAL flushed (fsync) at commit, replication |

</details>
