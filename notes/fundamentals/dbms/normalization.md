# Normalization

> **Level:** Beginner · Normalization organises tables to remove redundancy and the anomalies it causes (update, insert, delete).

## In one line

Normalization organises tables to remove redundancy and the anomalies it causes (update, insert, delete).

## Real-life analogy

Normalization is like keeping your friend's address in ONE contact card instead of writing it on ten sticky notes. When they move house, you update one place.

## Why it exists

- **Without it:** Without **Normalization**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Normalization organises tables to remove redundancy and the anomalies it causes (update, insert, delete).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Decompose**

1. **order_flat** → **products** (`2NF: product name/price depend on product_id only`): Partial dependency on the composite key (order_id, product_id) is removed.
2. **order_flat** → **customers** (`3NF: city depends on customer, not order`): Transitive dependency order → customer → city is removed.
3. **order_flat** → **orders** (`order facts`): Orders keep only the customer reference.
4. **order_flat** → **order_items** (`line facts: qty`): What depends on the whole key stays together.
5. **Update anomaly** → **customers** (`UPDATE 1 row`): Each fact is stored once, so updates can't contradict each other.
6. **order_items** → **products** (`join when needed`): Reads need joins; denormalize selectively if a hot query suffers.

**Problem**

7. **Update anomaly** → **order_flat** (`UPDATE city for Asha`): The city is repeated in every row of every order Asha placed.
8. **order_flat** (`3 rows to change, 1 missed`): Now the table says Asha lives in two cities.

## Small example

```text
customers(id, name, city)
products(id, name, price)
orders(id, customer_id → customers)
order_items(order_id → orders, product_id → products, qty, unit_price)
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Normalization.

## Hands-on: more code and commands

### Practice: normalize a flat table with SQL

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

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- **Insert**: can't add a product without an order.
- Skipping the basics of **Normalization** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Normalization** locally.

## Interview corner

<details><summary>2NF vs 3NF?</summary>
2NF removes dependencies on part of a composite key; 3NF removes dependencies of non-key attributes on other non-key attributes.
</details>

<details><summary>Is a 3NF table always in BCNF?</summary>
No. BCNF is stricter: a table can be in 3NF but have a determinant that isn't a candidate key, typically with overlapping candidate keys.
</details>

<details><summary>When would you denormalize?</summary>
When read performance on a hot path matters more than write simplicity and the duplicated data can be kept consistent.
</details>

## Quick revision

- **What it is:** Normalization organises tables to remove redundancy and the anomalies it causes (update, insert, delete).
- Redundancy causes update/insert/delete anomalies.
- 1NF atomic, 2NF whole key, 3NF nothing but the key, BCNF determinants are keys.
- Denormalize consciously for reads.
- **Update**: Asha moves → change many rows; miss one → inconsistent.

<details><summary>Quick comparison table (extra reference)</summary>

| order_id | customer | customer_city | product | price |
|---|---|---|---|---|
| 1 | Asha | Chennai | Pen | 10 |
| 1 | Asha | Chennai | Book | 200 |
| 2 | Asha | Chennai | Pen | 10 |

</details>
