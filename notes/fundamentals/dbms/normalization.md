# Normalization

> **Normalization** organises tables to remove redundancy and the **anomalies** it causes (update, insert, delete). Each normal form removes a kind of bad dependency. **Denormalization** deliberately adds redundancy back for read speed.

## Anomalies in an unnormalized table
| order_id | customer | customer_city | product | price |
|---|---|---|---|---|
| 1 | Asha | Chennai | Pen | 10 |
| 1 | Asha | Chennai | Book | 200 |
| 2 | Asha | Chennai | Pen | 10 |
- **Update**: Asha moves → change many rows; miss one → inconsistent.
- **Insert**: can't add a product without an order.
- **Delete**: deleting order 2 might lose the last record of a price.

## Functional dependency
`A → B` means A determines B (customer_id → city). Normal forms are rules about these.

## Normal forms
| Form | Rule | Fix |
|---|---|---|
| **1NF** | Atomic values, no repeating groups/arrays | One value per cell; separate rows/tables |
| **2NF** | 1NF + no **partial** dependency on part of a composite key | Move attributes depending on part of the key |
| **3NF** | 2NF + no **transitive** dependency (non-key → non-key) | Move to their own table |
| **BCNF** | Every determinant is a candidate key | Decompose further (rare cases) |
| 4NF / 5NF | Multi-valued / join dependencies | Rarely needed in practice |

### Example: key (order_id, product_id)
- `product_name` depends only on product_id → **2NF violation** → move to `products`.
- `customer_city` depends on customer_id which depends on order_id → **3NF violation** → `customers` table.

Result:
```text
customers(id, name, city)
products(id, name, price)
orders(id, customer_id → customers)
order_items(order_id → orders, product_id → products, qty, unit_price)
```
(`unit_price` copied at order time is not redundancy: it's a historical fact.)

> "Every non-key attribute must depend on the key, the whole key, and nothing but the key."

## Denormalization
| Why | Example |
|---|---|
| Avoid expensive joins on hot read paths | Store `customer_name` on `orders` for listing |
| Pre-computed aggregates | `products.review_count` |
| Read models / reporting | Star schemas in warehouses, CQRS views |
Costs: write complexity and risk of inconsistency; keep it in sync with triggers, events or batch jobs.

## Practice: normalize a flat table with SQL
```sql
-- 0NF/1NF problem: one row per order with repeated customer data
CREATE TABLE order_flat (
  order_id INT, customer_email TEXT, customer_name TEXT, customer_city TEXT,
  product_sku TEXT, product_name TEXT, qty INT
);

-- 3NF tables
CREATE TABLE customer (email TEXT PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE product  (sku TEXT PRIMARY KEY, name TEXT);
CREATE TABLE orders   (order_id INT PRIMARY KEY, customer_email TEXT REFERENCES customer(email));
CREATE TABLE order_item (order_id INT REFERENCES orders, sku TEXT REFERENCES product, qty INT,
                         PRIMARY KEY (order_id, sku));

-- migrate data
INSERT INTO customer SELECT DISTINCT customer_email, customer_name, customer_city FROM order_flat;
INSERT INTO product  SELECT DISTINCT product_sku, product_name FROM order_flat;
INSERT INTO orders   SELECT DISTINCT order_id, customer_email FROM order_flat;
INSERT INTO order_item SELECT order_id, product_sku, SUM(qty) FROM order_flat GROUP BY order_id, product_sku;

-- find update anomalies before normalizing: same email, different names
SELECT customer_email, COUNT(DISTINCT customer_name) AS names
FROM order_flat GROUP BY customer_email HAVING COUNT(DISTINCT customer_name) > 1;
```

## Interview questions
<details><summary>2NF vs 3NF?</summary>2NF removes dependencies on part of a composite key; 3NF removes dependencies of non-key attributes on other non-key attributes.</details>
<details><summary>Is a 3NF table always in BCNF?</summary>No. BCNF is stricter: a table can be in 3NF but have a determinant that isn't a candidate key, typically with overlapping candidate keys.</details>
<details><summary>When would you denormalize?</summary>When read performance on a hot path matters more than write simplicity and the duplicated data can be kept consistent.</details>

## Quick recap
- Redundancy causes update/insert/delete anomalies.
- 1NF atomic, 2NF whole key, 3NF nothing but the key, BCNF determinants are keys.
- Denormalize consciously for reads.
