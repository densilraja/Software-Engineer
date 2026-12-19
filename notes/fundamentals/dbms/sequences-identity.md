# Sequences & Identity Columns

> **Level:** Intermediate · Tables need unique IDs.

## In one line

Tables need unique IDs.

## Real-life analogy

Think of a database like a well-indexed bank register: fast to search, safe when ten clerks write at once, and safe even if the lights go out.

## Why it exists

- **Without it:** Without **Sequences & Identity Columns**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Tables need unique IDs.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Gaps**

1. **Tx A** → **order_seq** (`nextval → 1001`): Each call gets a unique number with no locking of the table.
2. **Tx B** → **order_seq** (`nextval → 1002`): Concurrent transactions never collide.
3. **Tx A** (`ROLLBACK`): Tx A fails.
4. **order_seq** (`1001 is NOT returned`): Sequence values are never rolled back, so there's a gap.
5. **Tx B** → **orders** (`INSERT id 1002, COMMIT`): IDs are unique and increasing, not consecutive.

**JPA allocation**

6. **Hibernate** → **order_seq** (`nextval (INCREMENT BY 50)`): One round trip reserves a block of 50 IDs.
7. **Hibernate** → **orders** (`batch INSERT 50 rows with ids`): IDs are known before insert, so JDBC batching works.

## Small example

```sql
-- standard SQL / PostgreSQL / Oracle 12c+
id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY
-- MySQL
id BIGINT AUTO_INCREMENT PRIMARY KEY
-- SQL Server
id BIGINT IDENTITY(1,1) PRIMARY KEY
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Sequence

```sql
CREATE SEQUENCE order_seq START WITH 1000 INCREMENT BY 1 CACHE 50;

SELECT nextval('order_seq');          -- PostgreSQL       (Oracle: order_seq.NEXTVAL)
SELECT currval('order_seq');          -- last value in this session
INSERT INTO orders (id, ...) VALUES (nextval('order_seq'), ...);
```
- `nextval` is **never rolled back**. A failed or rolled-back insert leaves a **gap**.
- `CACHE n` pre-allocates numbers in memory for speed. On a crash, the cached values are lost, which leaves bigger gaps.
- One sequence can serve several tables, for example a shared invoice number series.

### Gap-free numbers (invoices)

Some laws require consecutive invoice numbers. Sequences can't guarantee that. Use a counter row updated in the same transaction:
```sql
UPDATE invoice_counter SET last_no = last_no + 1 WHERE fy = '2026-27' RETURNING last_no;
```
This serializes invoice creation (a row lock), so use it only where it's truly required.

### JPA / Hibernate ID strategies

| Strategy | How | Notes |
|---|---|---|
| `IDENTITY` | DB auto-increment | Simple. Hibernate must INSERT immediately to learn the ID, which disables JDBC batch inserts |
| `SEQUENCE` | `nextval` before insert | Best for PostgreSQL/Oracle. With `allocationSize = 50`, one DB call gives 50 IDs, and batching works |
| `TABLE` | Counter table | Slow, avoid |
| `UUID` | Generated in the app | No DB round trip, globally unique. Random UUIDv4 fragments B-tree indexes, so prefer time-ordered UUIDv7 |

```java
@Id
@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "order_seq")
@SequenceGenerator(name = "order_seq", sequenceName = "order_seq", allocationSize = 50)
private Long id;
```
Make the DB sequence's `INCREMENT BY` match `allocationSize`.

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- `nextval` is **never rolled back**. A failed or rolled-back insert leaves a **gap**.
- Skipping the basics of **Sequences & Identity Columns** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Sequences & Identity Columns** locally.

## Interview corner

<details><summary>Why are there gaps in my IDs?</summary>
Sequence values are consumed even when the transaction rolls back, cached values are lost on restart, and Hibernate pre-allocates blocks. IDs are for uniqueness, not counting.
</details>

<details><summary>IDENTITY vs SEQUENCE in JPA?</summary>
IDENTITY lets the DB assign the ID at insert time, which disables batch inserts. SEQUENCE fetches IDs in advance (with allocationSize), so Hibernate can batch inserts. That makes it the better choice on databases with sequences.
</details>

<details><summary>Explain Sequences & Identity Columns in simple words.</summary>
Tables need unique IDs. Think of it like this: Think of a database like a well-indexed bank register: fast to search, safe when ten clerks write at once, and safe even if the lights go out.
</details>

## Quick revision

- **What it is:** Tables need unique IDs.
- `nextval` is **never rolled back**. A failed or rolled-back insert leaves a **gap**.
- `CACHE n` pre-allocates numbers in memory for speed. On a crash, the cached values are lost, which leaves bigger gaps.
- One sequence can serve several tables, for example a shared invoice number series.
- **Watch out:** nextval is never rolled back.

<details><summary>Quick comparison table (extra reference)</summary>

| Strategy | How | Notes |
|---|---|---|
| `IDENTITY` | DB auto-increment | Simple. Hibernate must INSERT immediately to learn the ID, which disables JDBC batch inserts |
| `SEQUENCE` | `nextval` before insert | Best for PostgreSQL/Oracle. With `allocationSize = 50`, one DB call gives 50 IDs, and batching works |
| `TABLE` | Counter table | Slow, avoid |
| `UUID` | Generated in the app | No DB round trip, globally unique. Random UUIDv4 fragments B-tree indexes, so prefer time-ordered UUIDv7 |

</details>
