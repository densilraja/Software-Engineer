# Triggers & Cursors

> **Level:** Advanced · A trigger is code the database runs automatically when a row is inserted, updated or deleted.

## In one line

A trigger is code the database runs automatically when a row is inserted, updated or deleted.

## Real-life analogy

Think of a database like a well-indexed bank register: fast to search, safe when ten clerks write at once, and safe even if the lights go out.

## Why it exists

- **Without it:** Without **Triggers & Cursors**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A trigger is code the database runs automatically when a row is inserted, updated or deleted.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Trigger**

1. **HR app** → **employee** (`UPDATE salary 80k → 95k`): The app only updates the employee.
2. **employee** → **trg_salary_audit** (`fires automatically`): The database runs the trigger for each changed row, in the same transaction.
3. **trg_salary_audit** → **salary_audit** (`INSERT (42, 80k, 95k, user, now)`): Audit happens no matter which client made the change.
4. **trg_salary_audit** (`trigger error → whole UPDATE fails`): Keep triggers small and documented, since they're hidden logic.

**Cursor**

5. **Cursor c_overdue** → **invoice rows** (`OPEN: run query`): The cursor holds a pointer into the result set.
6. **invoice rows** → **Cursor c_overdue** (`FETCH row 1`): FETCH row 1
7. **Cursor c_overdue** → **reminder** (`INSERT reminder`): Process one row…
8. **invoice rows** → **Cursor c_overdue** (`FETCH row 2 … until %NOTFOUND`): …then the next: slow for big sets.
9. **invoice rows** → **reminder** (`set-based INSERT … SELECT`): One statement does all rows at once.

## Small example

```sql
-- Minimal example: Triggers & Cursors
CREATE OR REPLACE TRIGGER trg_orders_bi
BEFORE INSERT ON orders FOR EACH ROW
BEGIN
  :NEW.created_at := SYSDATE;
  :NEW.order_no   := 'ORD-' || order_seq.NEXTVAL;
END;
/
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Triggers

| Timing | Level | Typical use |
|---|---|---|
| `BEFORE` | Row | Validate or modify `NEW` values (set `updated_at`, normalize email) |
| `AFTER` | Row | Audit log, maintain summary tables |
| `AFTER` | Statement | Once per statement (bulk logging) |
| `INSTEAD OF` | Row (views) | Make complex views writable |

#### PostgreSQL: audit trigger
```sql
CREATE TABLE salary_audit (
  emp_id BIGINT, old_salary NUMERIC, new_salary NUMERIC,
  changed_by TEXT DEFAULT current_user, changed_at TIMESTAMP DEFAULT now()
);

CREATE OR REPLACE FUNCTION log_salary_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.salary <> OLD.salary THEN
    INSERT INTO salary_audit(emp_id, old_salary, new_salary) VALUES (OLD.id, OLD.salary, NEW.salary);
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_salary_audit
AFTER UPDATE OF salary ON employee
FOR EACH ROW EXECUTE FUNCTION log_salary_change();
```

#### Oracle: BEFORE INSERT trigger

#### Cautions
- Hidden logic: developers may not know a trigger exists, so document it.
- Triggers run inside the same transaction. If the trigger fails, the whole statement fails.
- Row triggers on bulk updates multiply the work. Watch out for cascades of triggers calling triggers.
- Prefer app logic or CDC (Debezium) for publishing events. Use triggers for DB-local integrity and auditing.

### Cursors

```sql
-- PL/SQL explicit cursor
DECLARE
  CURSOR c_overdue IS
    SELECT id, customer_id, amount FROM invoice WHERE due_date < SYSDATE AND status = 'OPEN';
  r c_overdue%ROWTYPE;
BEGIN
  OPEN c_overdue;
  LOOP
    FETCH c_overdue INTO r;
    EXIT WHEN c_overdue%NOTFOUND;
    INSERT INTO reminder(invoice_id, customer_id) VALUES (r.id, r.customer_id);
  END LOOP;
  CLOSE c_overdue;
  COMMIT;
END;
/
-- shorter cursor FOR loop (implicit open/fetch/close)
BEGIN
  FOR r IN (SELECT id FROM invoice WHERE status = 'OPEN') LOOP
    process_invoice(r.id);
  END LOOP;
END;
/
```
Attributes: `%FOUND`, `%NOTFOUND`, `%ROWCOUNT`, `%ISOPEN`. Implicit cursors back every single DML statement (`SQL%ROWCOUNT`).

**Row-by-row is slow** ("slow-by-slow"). When a single set-based statement can do the job, use it:
```sql
INSERT INTO reminder(invoice_id, customer_id)
SELECT id, customer_id FROM invoice WHERE due_date < SYSDATE AND status = 'OPEN';
```
Use cursors when each row needs complex procedural logic or calls. Use `BULK COLLECT … LIMIT 1000` to batch.

JDBC's `ResultSet` with a fetch size is the client-side equivalent: it streams large results without loading everything into memory.

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Row triggers on bulk updates multiply the work. Watch out for cascades of triggers calling triggers.
- Skipping the basics of **Triggers & Cursors** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Triggers & Cursors** locally.

## Interview corner

<details><summary>BEFORE vs AFTER trigger?</summary>
BEFORE runs before the row is written and can change NEW values or reject the row. AFTER runs once the row is written, so it's good for audit logs and side tables.
</details>

<details><summary>Why avoid cursors when possible?</summary>
Processing rows one at a time causes many context switches and round trips. A set-based SQL statement lets the optimizer process all rows at once and is usually far faster.
</details>

<details><summary>Explain Triggers & Cursors in simple words.</summary>
A trigger is code the database runs automatically when a row is inserted, updated or deleted. Think of it like this: Think of a database like a well-indexed bank register: fast to search, safe when ten clerks write at once, and safe even if the lights go out.
</details>

## Quick revision

- **What it is:** A trigger is code the database runs automatically when a row is inserted, updated or deleted.
- Hidden logic: developers may not know a trigger exists, so document it.
- Triggers run inside the same transaction. If the trigger fails, the whole statement fails.
- Row triggers on bulk updates multiply the work. Watch out for cascades of triggers calling triggers.
- Prefer app logic or CDC (Debezium) for publishing events. Use triggers for DB-local integrity and auditing.

<details><summary>Quick comparison table (extra reference)</summary>

| Timing | Level | Typical use |
|---|---|---|
| `BEFORE` | Row | Validate or modify `NEW` values (set `updated_at`, normalize email) |
| `AFTER` | Row | Audit log, maintain summary tables |
| `AFTER` | Statement | Once per statement (bulk logging) |
| `INSTEAD OF` | Row (views) | Make complex views writable |

</details>
