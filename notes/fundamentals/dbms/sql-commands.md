# SQL Commands: DDL, DML, DCL, TCL

> SQL statements fall into families. **DDL** defines structure, **DML** changes and reads data, **DCL** controls permissions, and **TCL** controls transactions. Knowing which family a command belongs to tells you whether it can be rolled back and what locks it takes.

## The families
| Family | Commands | Purpose |
|---|---|---|
| **DDL** (Data Definition) | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`, `COMMENT` | Tables, indexes, views, schemas |
| **DML** (Data Manipulation) | `INSERT`, `UPDATE`, `DELETE`, `MERGE` / `UPSERT` | Change rows |
| **DQL** (Query) | `SELECT` | Read rows (often grouped with DML) |
| **DCL** (Control) | `GRANT`, `REVOKE` | Permissions |
| **TCL** (Transaction) | `BEGIN`, `COMMIT`, `ROLLBACK`, `SAVEPOINT` | Transaction boundaries |

## Examples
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

## DELETE vs TRUNCATE vs DROP
| | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Removes | Selected rows (WHERE) | All rows | Table + data + structure |
| Family | DML | DDL | DDL |
| Triggers fire | Yes | No | No |
| Speed | Row by row, logged | Fast (deallocates pages) | Fast |
| Rollback | Yes | Yes in PostgreSQL/SQL Server; **no** in MySQL/Oracle (implicit commit) | Same as TRUNCATE |
| Identity reset | No | Usually yes | n/a |

## Logical order of a SELECT
You write `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT`, but the database evaluates it as:
```
FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT (expressions, window functions) → DISTINCT → ORDER BY → LIMIT/OFFSET
```
That's why a column alias from SELECT can't be used in WHERE, but can be used in ORDER BY.

## Interview questions
<details><summary>Difference between DELETE, TRUNCATE and DROP?</summary>DELETE removes chosen rows, fires triggers and can be rolled back. TRUNCATE removes all rows quickly as DDL without row triggers. DROP removes the table definition entirely.</details>
<details><summary>Why can't I use a SELECT alias in WHERE?</summary>WHERE is evaluated before SELECT in the logical processing order, so the alias doesn't exist yet. Repeat the expression or use a subquery/CTE.</details>

## Quick recap
DDL defines structure, DML changes data, DQL reads, DCL grants and TCL commits. Know DELETE vs TRUNCATE vs DROP and the logical execution order.
