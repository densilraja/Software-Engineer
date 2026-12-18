# Stored Procedures, Functions & PL/SQL

> **Stored procedures** and **functions** are programs stored and executed **inside the database**. **PL/SQL** (Oracle) and **PL/pgSQL** (PostgreSQL) add variables, IF/LOOP, and exception handling to SQL. Use them to run multi-step logic close to the data in one round trip.

## Procedure vs function
| | Procedure | Function |
|---|---|---|
| Returns | Nothing, or OUT parameters | A value (scalar or table) |
| Called with | `CALL proc(...)` / `EXEC` | Inside SQL: `SELECT fn(...)` |
| Transaction control | Can COMMIT/ROLLBACK (PG 11+, Oracle) | Usually not |
| Use | Business operations, batch jobs | Calculations reused in queries |

## PL/SQL (Oracle) example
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

## PL/pgSQL function (PostgreSQL)
```sql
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

## Calling from Java / Spring
```java
SimpleJdbcCall call = new SimpleJdbcCall(jdbcTemplate).withProcedureName("transfer_funds");
Map<String, Object> out = call.execute(Map.of("p_from", 1, "p_to", 2, "p_amount", 500));
String status = (String) out.get("P_STATUS");
```
Spring Data JPA: `@Procedure("transfer_funds")` on a repository method.

## Pros and cons
| ✅ | ❌ |
|---|---|
| One round trip for many statements | Business logic split between app and DB |
| Data-heavy work runs next to the data | Harder to test, version and debug; vendor lock-in |
| Can grant EXECUTE without table access | DB CPU is the most expensive to scale |
Modern microservices keep most logic in the app. Procedures still shine for bulk data jobs, legacy banking/ERP systems and reporting.

## Interview questions
<details><summary>Procedure vs function?</summary>A function returns a value and can be used inside SQL statements. A procedure is called on its own, may return OUT parameters and typically performs actions, including transaction control.</details>
<details><summary>How are exceptions handled in PL/SQL?</summary>In the EXCEPTION section with WHEN handlers for predefined (NO_DATA_FOUND, TOO_MANY_ROWS) or user-defined exceptions, usually rolling back and either setting a status or re-raising.</details>

## Quick recap
Procedures perform actions, functions return values. PL/SQL blocks are DECLARE/BEGIN/EXCEPTION/END. Use them for data-heavy logic in one round trip, and weigh testability and lock-in.
