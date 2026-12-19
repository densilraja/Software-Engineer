# Stored Procedures, Functions & PL/SQL

> **Level:** Advanced · Stored procedures and functions are programs stored and executed inside the database.

## In one line

Stored procedures and functions are programs stored and executed inside the database.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Stored Procedures, Functions & PL/SQL**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Stored procedures and functions are programs stored and executed inside the database.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Success**

1. **Java app** → **transfer_funds** (`CALL transfer_funds(1, 2, 500)`): One network call starts the whole operation.
2. **transfer_funds** → **account 1** (`SELECT … FOR UPDATE; check balance`): Logic runs inside the database, next to the data.
3. **transfer_funds** → **account 1** (`balance − 500`): Balance − 500
4. **transfer_funds** → **account 2** (`balance + 500`): Balance + 500
5. **transfer_funds** → **ledger** (`INSERT ledger row`): INSERT ledger row
6. **transfer_funds** → **Java app** (`COMMIT; p_status = 'OK'`): OUT parameter returns the result.

**Exception**

7. **Java app** → **transfer_funds** (`CALL transfer_funds(2, 1, 9000)`): CALL transfer_funds(2, 1, 9000)
8. **transfer_funds** → **account 2** (`balance 300 < 9000`): RAISE insufficient_funds.
9. **transfer_funds** (`EXCEPTION WHEN insufficient_funds → ROLLBACK`): The handler undoes any partial work.
10. **transfer_funds** → **Java app** (`p_status = 'INSUFFICIENT_FUNDS'`): The app gets a clean business error.

## Small example

```sql
-- Minimal example: Stored Procedures, Functions & PL/SQL
CREATE OR REPLACE FUNCTION order_total(p_order_id BIGINT)
RETURNS BIGINT LANGUAGE plpgsql STABLE AS $$
DECLARE v_total BIGINT;
BEGIN
  SELECT COALESCE(SUM(qty * price_paise), 0) INTO v_total
  FROM order_item WHERE order_id = p_order_id;
  RETURN v_total;
END;
$$;

SELECT id, order_total(id) FROM orders WHERE customer_id = 7;
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### PL/SQL (Oracle) example

```sql
CREATE OR REPLACE PROCEDURE transfer_funds(
    p_from   IN  NUMBER,
    p_to     IN  NUMBER,
    p_amount IN  NUMBER,
    p_status OUT VARCHAR2
) AS
    v_balance NUMBER;
    insufficient_funds EXCEPTION;
BEGIN
    SELECT balance INTO v_balance FROM account WHERE id = p_from FOR UPDATE;
    IF v_balance < p_amount THEN
        RAISE insufficient_funds;
    END IF;

    UPDATE account SET balance = balance - p_amount WHERE id = p_from;
    UPDATE account SET balance = balance + p_amount WHERE id = p_to;
    INSERT INTO ledger(from_id, to_id, amount, created_at) VALUES (p_from, p_to, p_amount, SYSDATE);
    COMMIT;
    p_status := 'OK';
EXCEPTION
    WHEN insufficient_funds THEN ROLLBACK; p_status := 'INSUFFICIENT_FUNDS';
    WHEN NO_DATA_FOUND      THEN ROLLBACK; p_status := 'NO_ACCOUNT';
    WHEN OTHERS             THEN ROLLBACK; RAISE;
END;
/
```
Block structure: `DECLARE` (variables) → `BEGIN` (logic) → `EXCEPTION` (handlers) → `END`.
Also: `%TYPE` / `%ROWTYPE` for variable types, `FOR rec IN (SELECT …) LOOP`, packages (spec + body), `BULK COLLECT` / `FORALL` for fast bulk operations.

### Calling from Java / Spring

```java
SimpleJdbcCall call = new SimpleJdbcCall(jdbcTemplate).withProcedureName("transfer_funds");
Map<String, Object> out = call.execute(Map.of("p_from", 1, "p_to", 2, "p_amount", 500));
String status = (String) out.get("P_STATUS");
```
Spring Data JPA: `@Procedure("transfer_funds")` on a repository method.

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **Stored Procedures, Functions & PL/SQL** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Stored Procedures, Functions & PL/SQL** locally.
- Copying a snippet from the internet without checking how **Stored Procedures, Functions & PL/SQL** behaves under real production load.

## Interview corner

<details><summary>Procedure vs function?</summary>
A function returns a value and can be used inside SQL statements. A procedure is called on its own, may return OUT parameters and typically performs actions, including transaction control.
</details>

<details><summary>How are exceptions handled in PL/SQL?</summary>
In the EXCEPTION section with WHEN handlers for predefined (NO_DATA_FOUND, TOO_MANY_ROWS) or user-defined exceptions, usually rolling back and either setting a status or re-raising.
</details>

<details><summary>Explain Stored Procedures, Functions & PL/SQL in simple words.</summary>
Stored procedures and functions are programs stored and executed inside the database. Think of it like this: Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and…
</details>

## Quick revision

- **What it is:** Stored procedures and functions are programs stored and executed inside the database.
- **Watch out:** Skipping the basics of Stored Procedures, Functions & PL/SQL and jumping straight into advanced tuning before…
- **In the animation:** starts with `CALL transfer_funds(1, 2, 500)` and finishes at `p_status = 'INSUFFICIENT_FUNDS'`.
- **Remember the analogy:** Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every…
- Practice **Stored Procedures, Functions & PL/SQL** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| | Procedure | Function |
|---|---|---|
| Returns | Nothing, or OUT parameters | A value (scalar or table) |
| Called with | `CALL proc(...)` / `EXEC` | Inside SQL: `SELECT fn(...)` |
| Transaction control | Can COMMIT/ROLLBACK (PG 11+, Oracle) | Usually not |
| Use | Business operations, batch jobs | Calculations reused in queries |

</details>
