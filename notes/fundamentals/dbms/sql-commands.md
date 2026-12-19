# SQL Commands: DDL, DML, DCL, TCL

> **Level:** Beginner · SQL statements fall into families.

## In one line

SQL statements fall into families.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **SQL Commands: DDL, DML, DCL, TCL**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** SQL statements fall into families.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Families**

1. **DBA / migration** → **SQL engine** (`DDL: CREATE TABLE customer`): DDL defines structure.
2. **SQL engine** → **Catalog** (`store definition`): The table definition lives in the system catalog.
3. **DBA / migration** → **Privileges** (`DCL: GRANT SELECT, INSERT TO orders_app`): DCL controls who may do what.
4. **orders app** → **SQL engine** (`TCL: BEGIN; DML: INSERT …`): DML changes rows inside a transaction.
5. **SQL engine** → **Privileges** (`check privilege`): The INSERT is allowed for orders_app.
6. **SQL engine** → **customer table** (`write row`): Write row
7. **orders app** → **Transaction log** (`TCL: COMMIT`): COMMIT makes the change durable and visible.

**SELECT order**

8. **orders app** → **SQL engine** (`SELECT … WHERE … GROUP BY … ORDER BY`): Written in one order…
9. **SQL engine** (`FROM → WHERE → GROUP BY → HAVING`): …evaluated in another: rows first, then groups.
10. **SQL engine** (`SELECT → DISTINCT → ORDER BY → LIMIT`): So SELECT aliases work in ORDER BY but not in WHERE.

## Small example

```text
FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT (expressions, window functions) → DISTINCT → ORDER BY → LIMIT/OFFSET
```

**Expected output:** Runs cleanly and confirms the expected behaviour for SQL Commands: DDL, DML, DCL, TCL.

## Hands-on: more code and commands

### Examples

```sql
-- DDL
CREATE TABLE customer (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      VARCHAR(255) NOT NULL UNIQUE,
  name       VARCHAR(100) NOT NULL,
  created_at TIMESTAMP    NOT NULL DEFAULT now()
);
ALTER TABLE customer ADD COLUMN phone VARCHAR(20);
CREATE INDEX idx_customer_name ON customer(name);

-- DML
INSERT INTO customer (email, name) VALUES ('asha@example.com', 'Asha');
UPDATE customer SET phone = '+91-90000-00000' WHERE id = 1;
DELETE FROM customer WHERE created_at < now() - INTERVAL '5 years';
INSERT INTO stock (sku, qty) VALUES ('sku-9', 5)
  ON CONFLICT (sku) DO UPDATE SET qty = stock.qty + EXCLUDED.qty;    -- upsert (PostgreSQL)

-- DCL
GRANT SELECT, INSERT, UPDATE ON customer TO orders_app;
REVOKE DELETE ON customer FROM orders_app;

-- TCL
BEGIN;
UPDATE account SET balance = balance - 500 WHERE id = 1;
SAVEPOINT after_debit;
UPDATE account SET balance = balance + 500 WHERE id = 2;
COMMIT;            -- or ROLLBACK / ROLLBACK TO after_debit
```

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **SQL Commands: DDL, DML, DCL, TCL** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **SQL Commands: DDL, DML, DCL, TCL** locally.
- Copying a snippet from the internet without checking how **SQL Commands: DDL, DML, DCL, TCL** behaves under real production load.

## Interview corner

<details><summary>Difference between DELETE, TRUNCATE and DROP?</summary>
DELETE removes chosen rows, fires triggers and can be rolled back. TRUNCATE removes all rows quickly as DDL without row triggers. DROP removes the table definition entirely.
</details>

<details><summary>Why can't I use a SELECT alias in WHERE?</summary>
WHERE is evaluated before SELECT in the logical processing order, so the alias doesn't exist yet. Repeat the expression or use a subquery/CTE.
</details>

<details><summary>Explain SQL Commands: DDL, DML, DCL, TCL in simple words.</summary>
SQL statements fall into families. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** SQL statements fall into families.
- **Watch out:** Skipping the basics of SQL Commands: DDL, DML, DCL, TCL and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `DDL: CREATE TABLE customer` and finishes at `SELECT → DISTINCT → ORDER BY → LIMIT`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **SQL Commands: DDL, DML, DCL, TCL** once with a small snippet before moving to the next lesson.

## Full command reference

```text
FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT (expressions, window functions) → DISTINCT → ORDER BY → LIMIT/OFFSET
```
