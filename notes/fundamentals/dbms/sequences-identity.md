# Sequences & Identity Columns

> Tables need unique IDs. A **sequence** is a database object that hands out increasing numbers. An **identity / auto-increment column** is a sequence attached to a column. They are fast and concurrency-safe, but **not gap-free**.

## Sequence
```sql
CREATE SEQUENCE order_seq START WITH 1000 INCREMENT BY 1 CACHE 50;

SELECT nextval('order_seq');          -- PostgreSQL       (Oracle: order_seq.NEXTVAL)
SELECT currval('order_seq');          -- last value in this session
INSERT INTO orders (id, ...) VALUES (nextval('order_seq'), ...);
```
- `nextval` is **never rolled back**. A failed or rolled-back insert leaves a **gap**.
- `CACHE n` pre-allocates numbers in memory for speed. On a crash, the cached values are lost, which leaves bigger gaps.
- One sequence can serve several tables, for example a shared invoice number series.

## Identity / auto-increment
```sql
-- standard SQL / PostgreSQL / Oracle 12c+
id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY
-- MySQL
id BIGINT AUTO_INCREMENT PRIMARY KEY
-- SQL Server
id BIGINT IDENTITY(1,1) PRIMARY KEY
```
`GENERATED ALWAYS` rejects manual values. `BY DEFAULT` allows them.

## Gap-free numbers (invoices)
Some laws require consecutive invoice numbers. Sequences can't guarantee that. Use a counter row updated in the same transaction:
```sql
UPDATE invoice_counter SET last_no = last_no + 1 WHERE fy = '2026-27' RETURNING last_no;
```
This serializes invoice creation (a row lock), so use it only where it's truly required.

## JPA / Hibernate ID strategies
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

## Distributed IDs
Across shards or services, use Snowflake-style IDs (timestamp + machine + counter), UUIDv7, or per-shard sequence ranges. See HLD → ID generation.

## Interview questions
<details><summary>Why are there gaps in my IDs?</summary>Sequence values are consumed even when the transaction rolls back, cached values are lost on restart, and Hibernate pre-allocates blocks. IDs are for uniqueness, not counting.</details>
<details><summary>IDENTITY vs SEQUENCE in JPA?</summary>IDENTITY lets the DB assign the ID at insert time, which disables batch inserts. SEQUENCE fetches IDs in advance (with allocationSize), so Hibernate can batch inserts. That makes it the better choice on databases with sequences.</details>

## Quick recap
Sequences and identity columns give unique, fast, gappy IDs. Use gap-free counters only for legal numbering. In JPA, SEQUENCE with allocationSize, or UUIDv7 for app-side IDs.
