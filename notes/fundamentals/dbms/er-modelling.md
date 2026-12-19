# ER Modelling & Keys

> **Level:** Beginner · An Entity-Relationship model describes the data before you build tables: entities (things), their attributes, and the relationships between them with cardinality.

## In one line

An Entity-Relationship model describes the data before you build tables: entities (things), their attributes, and the relationships between them with cardinality.

## Real-life analogy

Think of a database like a well-indexed bank register: fast to search, safe when ten clerks write at once, and safe even if the lights go out.

## Why it exists

- **Without it:** Without **ER Modelling & Keys**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** An Entity-Relationship model describes the data before you build tables: entities (things), their attributes, and the relationships between them with cardinality.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Relationships**

1. **customers** → **orders** (`1 : N (places)`): One customer has many orders, so the FK lives on orders.
2. **orders** → **order_items** (`1 : N`): An order has many lines.
3. **products** → **order_items** (`1 : N`): A product appears in many lines.
4. **order_items** (`M : N via junction table`): Orders ⇄ products is many-to-many, resolved by order_items.

**Integrity**

5. **App** → **orders** (`INSERT customer_id = 999`): No customer 999 exists.
6. **orders** → **Constraint check** (`FK check`): The database verifies the referenced row.
7. **Constraint check** → **App** (`ERROR: violates foreign key`): Orphan data is rejected.
8. **App** → **customers** (`INSERT duplicate email`): Another account with the same email.
9. **Constraint check** → **App** (`ERROR: unique violation`): The alternate key (UNIQUE) enforces business rules in the database.
10. **App** → **orders** (`DELETE order 7`): ON DELETE CASCADE on order_items.
11. **orders** → **order_items** (`cascade delete lines`): Dependent (weak entity) rows go too.

## Small example

```sql
-- Minimal example: ER Modelling & Keys
CREATE TABLE customers (
  id         BIGSERIAL PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  name       TEXT NOT NULL
);
CREATE TABLE orders (
  id          BIGSERIAL PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  placed_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE products (id BIGSERIAL PRIMARY KEY, sku TEXT UNIQUE NOT NULL, price NUMERIC(10,2));
CREATE TABLE order_items (
  order_id   BIGINT REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT REFERENCES products(id),
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### From ER diagram to SQL

Customer 1, N Order, Order N, M Product (via order_item):
```sql
CREATE TABLE customer (
  id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name  VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE
);
CREATE TABLE product (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku         VARCHAR(30) NOT NULL UNIQUE,
  price_paise BIGINT NOT NULL CHECK (price_paise >= 0)
);
CREATE TABLE orders (                                   -- 1:N → FK on the "many" side
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customer(id),
  created_at  TIMESTAMP NOT NULL DEFAULT now()
);
CREATE TABLE order_item (                               -- M:N → junction table
  order_id    BIGINT REFERENCES orders(id) ON DELETE CASCADE,
  product_id  BIGINT REFERENCES product(id),
  qty         INT NOT NULL CHECK (qty > 0),
  PRIMARY KEY (order_id, product_id)
);
CREATE TABLE customer_profile (                          -- 1:1 → PK is also FK
  customer_id BIGINT PRIMARY KEY REFERENCES customer(id),
  date_of_birth DATE
);

-- practice: everything Asha bought
SELECT p.sku, oi.qty, o.created_at
FROM customer c
JOIN orders o      ON o.customer_id = c.id
JOIN order_item oi ON oi.order_id = o.id
JOIN product p     ON p.id = oi.product_id
WHERE c.email = 'asha@example.com';
```

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **ER Modelling & Keys** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **ER Modelling & Keys** locally.
- Copying a snippet from the internet without checking how **ER Modelling & Keys** behaves under real production load.

## Interview corner

<details><summary>How do you implement a many-to-many relationship?</summary>
With a junction table holding foreign keys to both tables, usually with a composite primary key.
</details>

<details><summary>Candidate key vs primary key?</summary>
Candidate keys are all minimal unique identifiers; the primary key is the one you choose to identify rows.
</details>

<details><summary>Surrogate vs natural key?</summary>
Surrogate keys are stable and compact; natural keys carry meaning but can change or be sensitive.
</details>

## Quick revision

- **What it is:** An Entity-Relationship model describes the data before you build tables: entities (things), their attributes, and the relationships between them with cardinality.
- Entities, attributes, relationships, cardinality.
- 1:N → FK on many side; M:N → junction table.
- PK, FK, UNIQUE and CHECK protect integrity.
- **Watch out:** Skipping the basics of ER Modelling & Keys and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Concept | Example |
|---|---|
| Entity | Customer, Order, Product |
| Attribute | name, email, price |
| Key attribute | customer_id |
| Relationship | Customer **places** Order |
| Cardinality | 1:1, 1:N, M:N |
| Participation | Total (every order must have a customer) / partial |
| Weak entity | OrderLine depends on Order (key = order_id + line_no) |

</details>
