# Keys & Constraints

> **Constraints** are rules the database enforces on every write, so bad data can't get in no matter which app writes it. **Keys** identify rows (primary key) and link tables (foreign key).

## Keys
| Key | Meaning |
|---|---|
| **Super key** | Any set of columns that uniquely identifies a row |
| **Candidate key** | A minimal super key (no extra columns). A table can have several (`id`, `email`) |
| **Primary key (PK)** | The chosen candidate key: unique + NOT NULL, one per table, usually the clustered index |
| **Alternate key** | Candidate keys not chosen as PK → enforce with UNIQUE |
| **Composite key** | Key made of 2+ columns (`order_id, line_no`) |
| **Foreign key (FK)** | Column(s) referencing another table's PK/unique key |
| **Surrogate key** | Meaningless generated ID (identity, sequence, UUID) |
| **Natural key** | Real-world identifier (PAN, ISBN, email). Can change, so it's risky as a PK |

## Constraints
```sql
CREATE TABLE orders (
  id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_no     VARCHAR(20) NOT NULL UNIQUE,
  customer_id  BIGINT NOT NULL
               REFERENCES customer(id) ON DELETE RESTRICT,
  status       VARCHAR(20) NOT NULL DEFAULT 'NEW'
               CHECK (status IN ('NEW','PAID','SHIPPED','CANCELLED')),
  amount_paise BIGINT NOT NULL CHECK (amount_paise >= 0)
);

CREATE TABLE order_item (
  order_id BIGINT REFERENCES orders(id) ON DELETE CASCADE,
  line_no  INT,
  sku      VARCHAR(30) NOT NULL,
  qty      INT NOT NULL CHECK (qty > 0),
  PRIMARY KEY (order_id, line_no)          -- composite key
);
```
| Constraint | Ensures |
|---|---|
| `NOT NULL` | A value is present |
| `UNIQUE` | No duplicates (NULLs usually allowed multiple times) |
| `PRIMARY KEY` | UNIQUE + NOT NULL |
| `FOREIGN KEY` | Referenced row exists (**referential integrity**) |
| `CHECK` | Custom condition |
| `DEFAULT` | Value when none given |
| Exclusion (PostgreSQL) | No overlapping ranges (room bookings) |

## Foreign key actions
| ON DELETE / ON UPDATE | Effect when parent row is deleted/updated |
|---|---|
| `RESTRICT` / `NO ACTION` (default) | Reject while children exist |
| `CASCADE` | Delete/update the children too |
| `SET NULL` | Set the child FK to NULL |
| `SET DEFAULT` | Set the child FK to its default |

Index your FK columns. Many databases (PostgreSQL included) don't do it automatically, and without the index, deletes on the parent scan the whole child table.

## Why enforce in the database?
Application validation can be bypassed (another service, a script, a race between two requests). Constraints are the last line of defence. Unique constraints are also the reliable way to prevent duplicates under concurrency.

## Interview questions
<details><summary>Primary key vs unique key?</summary>Both prevent duplicates. A primary key is also NOT NULL, there's only one per table, and it's usually the clustered index. A table can have many unique keys, and they may allow NULLs.</details>
<details><summary>What is referential integrity?</summary>The guarantee that every foreign key value points to an existing row in the referenced table, enforced by FK constraints.</details>
<details><summary>Surrogate vs natural key?</summary>A surrogate is a generated, meaningless ID that is stable and compact. A natural key carries business meaning but can change or be reused. A common approach is a surrogate PK plus a UNIQUE constraint on the natural key.</details>

## Quick recap
PK identifies, FK links (with RESTRICT/CASCADE/SET NULL), UNIQUE/CHECK/NOT NULL guard data. Enforce in the DB and index the FKs.
