# Keys & Constraints

> **Level:** Beginner · Constraints are rules the database enforces on every write, so bad data can't get in no matter which app writes it.

## In one line

Constraints are rules the database enforces on every write, so bad data can't get in no matter which app writes it.

## Real-life analogy

Think of a database like a well-indexed bank register: fast to search, safe when ten clerks write at once, and safe even if the lights go out.

## Why it exists

- **Without it:** Without **Keys & Constraints**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Constraints are rules the database enforces on every write, so bad data can't get in no matter which app writes it.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Integrity checks**

1. **Any client** → **orders** (`INSERT order for customer 7`): The FK requires customer 7 to exist.
2. **orders** → **customer** (`lookup PK 7 → found`): Lookup PK 7 → found
3. **orders** → **Accepted** (`insert ok`): Insert ok
4. **Any client** → **orders** (`INSERT order for customer 999`): INSERT order for customer 999
5. **orders** → **Rejected** (`FK violation`): No orphan orders: referential integrity.
6. **Any client** → **customer** (`INSERT duplicate email`): INSERT duplicate email
7. **customer** → **Rejected** (`UNIQUE violation`): Reliable even when two requests race.
8. **Any client** → **orders** (`amount = -50`): Amount = -50
9. **orders** → **Rejected** (`CHECK violation`): CHECK violation

**Delete actions**

10. **Any client** → **orders** (`DELETE order 1001`): Order_item has ON DELETE CASCADE.
11. **orders** → **order_item** (`cascade: delete its lines`): Children are removed automatically.
12. **Any client** → **customer** (`DELETE customer 7`): Orders uses ON DELETE RESTRICT.
13. **customer** → **Rejected** (`restricted: orders exist`): You must deal with the orders first.

## Small example

```sql
-- Minimal example: Keys & Constraints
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
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **Keys & Constraints** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Keys & Constraints** locally.
- Copying a snippet from the internet without checking how **Keys & Constraints** behaves under real production load.

## Interview corner

<details><summary>Primary key vs unique key?</summary>
Both prevent duplicates. A primary key is also NOT NULL, there's only one per table, and it's usually the clustered index. A table can have many unique keys, and they may allow NULLs.
</details>

<details><summary>What is referential integrity?</summary>
The guarantee that every foreign key value points to an existing row in the referenced table, enforced by FK constraints.
</details>

<details><summary>Surrogate vs natural key?</summary>
A surrogate is a generated, meaningless ID that is stable and compact. A natural key carries business meaning but can change or be reused. A common approach is a surrogate PK plus a UNIQUE constraint on the natural key.
</details>

## Quick revision

- **What it is:** Constraints are rules the database enforces on every write, so bad data can't get in no matter which app writes it.
- **Watch out:** Skipping the basics of Keys & Constraints and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `INSERT order for customer 7` and finishes at `restricted: orders exist`.
- **Remember the analogy:** Think of a database like a well-indexed bank register: fast to search, safe when ten clerks write at once, and…
- Practice **Keys & Constraints** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
