# ER Modelling & Keys

> An **Entity-Relationship model** describes the data before you build tables: **entities** (things), their **attributes**, and the **relationships** between them with **cardinality**. It maps directly to tables, primary keys and foreign keys.

## Building blocks
| Concept | Example |
|---|---|
| Entity | Customer, Order, Product |
| Attribute | name, email, price |
| Key attribute | customer_id |
| Relationship | Customer **places** Order |
| Cardinality | 1:1, 1:N, M:N |
| Participation | Total (every order must have a customer) / partial |
| Weak entity | OrderLine depends on Order (key = order_id + line_no) |

## Mapping to tables
| Relationship | Implementation |
|---|---|
| 1:1 | FK with UNIQUE on either side (or merge tables) |
| **1:N** | FK on the "many" side: `orders.customer_id → customers.id` |
| **M:N** | **Junction table**: `order_items(order_id, product_id, qty)` |

```sql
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
  qty        INT NOT NULL CHECK (qty > 0),
  PRIMARY KEY (order_id, product_id)
);
```

## Keys
| Key | Meaning |
|---|---|
| **Super key** | Any set of columns that uniquely identifies a row |
| **Candidate key** | Minimal super key (no extra columns) |
| **Primary key** | Chosen candidate key; NOT NULL, unique |
| Alternate key | Other candidate keys (e.g. email, enforced with UNIQUE) |
| **Foreign key** | References a key in another table; enforces referential integrity |
| Composite key | Key of several columns (order_id, product_id) |
| Surrogate vs natural | Generated id vs real-world value (email, PAN) |

## Integrity constraints
NOT NULL, UNIQUE, CHECK, PRIMARY KEY, FOREIGN KEY (with ON DELETE CASCADE / RESTRICT / SET NULL).

## Real-world view
Most teams use surrogate keys (BIGINT or UUIDv7) as PKs plus UNIQUE constraints on natural keys. FKs catch bugs early; very high-scale systems sometimes drop them across shards and enforce integrity in code.

## From ER diagram to SQL
Customer 1—N Order, Order N—M Product (via order_item):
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

## Interview questions
<details><summary>How do you implement a many-to-many relationship?</summary>With a junction table holding foreign keys to both tables, usually with a composite primary key.</details>
<details><summary>Candidate key vs primary key?</summary>Candidate keys are all minimal unique identifiers; the primary key is the one you choose to identify rows.</details>
<details><summary>Surrogate vs natural key?</summary>Surrogate keys are stable and compact; natural keys carry meaning but can change or be sensitive.</details>

## Quick recap
- Entities, attributes, relationships, cardinality.
- 1:N → FK on many side; M:N → junction table.
- PK, FK, UNIQUE and CHECK protect integrity.
