# Triggers & Cursors

> A **trigger** is code the database runs **automatically** when a row is inserted, updated or deleted. Use triggers for auditing, derived columns and enforcing rules. A **cursor** lets procedural code walk through a query's result **one row at a time**.

## Triggers
| Timing | Level | Typical use |
|---|---|---|
| `BEFORE` | Row | Validate or modify `NEW` values (set `updated_at`, normalize email) |
| `AFTER` | Row | Audit log, maintain summary tables |
| `AFTER` | Statement | Once per statement (bulk logging) |
| `INSTEAD OF` | Row (views) | Make complex views writable |

### PostgreSQL: audit trigger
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

### Oracle: BEFORE INSERT trigger
```sql
CREATE OR REPLACE TRIGGER trg_orders_bi
BEFORE INSERT ON orders FOR EACH ROW
BEGIN
  :NEW.created_at := SYSDATE;
  :NEW.order_no   := 'ORD-' || order_seq.NEXTVAL;
END;
/
```

### Cautions
- Hidden logic: developers may not know a trigger exists, so document it.
- Triggers run inside the same transaction. If the trigger fails, the whole statement fails.
- Row triggers on bulk updates multiply the work. Watch out for cascades of triggers calling triggers.
- Prefer app logic or CDC (Debezium) for publishing events. Use triggers for DB-local integrity and auditing.

## Cursors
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

## Interview questions
<details><summary>BEFORE vs AFTER trigger?</summary>BEFORE runs before the row is written and can change NEW values or reject the row. AFTER runs once the row is written, so it's good for audit logs and side tables.</details>
<details><summary>Why avoid cursors when possible?</summary>Processing rows one at a time causes many context switches and round trips. A set-based SQL statement lets the optimizer process all rows at once and is usually far faster.</details>

## Quick recap
Triggers are automatic per-row or per-statement code for auditing and derived values: keep them small and documented. Cursors loop over results: prefer set-based SQL, or bulk fetch when you must loop.
