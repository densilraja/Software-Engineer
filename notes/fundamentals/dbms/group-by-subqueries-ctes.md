# GROUP BY, Subqueries & CTEs

> **Level:** Intermediate · Aggregates (COUNT, SUM, AVG, MIN, MAX) collapse rows into groups.

## In one line

Aggregates (COUNT, SUM, AVG, MIN, MAX) collapse rows into groups.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **GROUP BY, Subqueries & CTEs**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Aggregates (COUNT, SUM, AVG, MIN, MAX) collapse rows into groups.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Aggregate**

1. **orders** → **WHERE** (`filter rows`): WHERE runs first and can't use aggregates.
2. **WHERE** → **GROUP BY** (`6,200 paid rows`): Rows are bucketed by customer.
3. **GROUP BY** (`COUNT(*), SUM(amount) per customer`): One output row per group.
4. **GROUP BY** → **HAVING** (`1,450 groups`): HAVING filters groups using aggregates.
5. **HAVING** → **Result** (`83 big spenders`): 83 big spenders

**CTE + EXISTS**

6. **orders** → **WITH paid AS (…)** (`paid totals per customer`): A CTE names an intermediate result so the next step can use it.
7. **WITH paid AS (…)** → **Result** (`join with customer`): Reads top-down like a pipeline.
8. **Result** → **orders** (`EXISTS(recent order?)`): A correlated EXISTS checks each customer and stops at the first match.

## Small example

```sql
-- Minimal example: GROUP BY, Subqueries & CTEs
WITH RECURSIVE chain AS (
  SELECT id, name, manager_id, 1 AS level FROM employee WHERE id = 42      -- anchor
  UNION ALL
  SELECT e.id, e.name, e.manager_id, c.level + 1
  FROM employee e JOIN chain c ON e.id = c.manager_id                      -- step up
)
SELECT * FROM chain;    -- employee 42 and all their managers up to the CEO
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### GROUP BY & HAVING

```sql
SELECT customer_id,
       COUNT(*)          AS orders,
       SUM(amount_paise) AS total
FROM orders
WHERE status = 'PAID'              -- filters rows (before grouping)
GROUP BY customer_id
HAVING SUM(amount_paise) > 100000  -- filters groups (after grouping)
ORDER BY total DESC;
```
- Every selected column must be in GROUP BY or inside an aggregate.
- `COUNT(*)` counts rows. `COUNT(col)` skips NULLs. `COUNT(DISTINCT col)` counts unique values.
- **WHERE vs HAVING**: WHERE runs before grouping and can't use aggregates. HAVING runs after.

### Subqueries

```sql
-- scalar subquery
SELECT name, (SELECT COUNT(*) FROM orders o WHERE o.customer_id = c.id) AS order_count
FROM customer c;

-- IN
SELECT * FROM product WHERE id IN (SELECT product_id FROM order_item WHERE qty > 10);

-- correlated EXISTS: customers who ordered in the last 30 days
SELECT c.* FROM customer c
WHERE EXISTS (SELECT 1 FROM orders o
              WHERE o.customer_id = c.id AND o.created_at > now() - INTERVAL '30 days');

-- second highest salary
SELECT MAX(salary) FROM employee WHERE salary < (SELECT MAX(salary) FROM employee);
```
- A **correlated** subquery references the outer row. Conceptually it runs per row, but optimizers usually rewrite it as a join.
- `EXISTS` stops at the first match. `NOT IN` returns nothing if the subquery yields a NULL, so prefer `NOT EXISTS`.

### CTEs (WITH)

```sql
WITH paid AS (
  SELECT customer_id, SUM(amount_paise) AS total
  FROM orders WHERE status = 'PAID'
  GROUP BY customer_id
),
vip AS (
  SELECT customer_id FROM paid WHERE total > 500000
)
SELECT c.name, p.total
FROM vip v JOIN paid p USING (customer_id) JOIN customer c ON c.id = v.customer_id;
```

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **GROUP BY, Subqueries & CTEs** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **GROUP BY, Subqueries & CTEs** locally.
- Copying a snippet from the internet without checking how **GROUP BY, Subqueries & CTEs** behaves under real production load.

## Interview corner

<details><summary>WHERE vs HAVING?</summary>
WHERE filters individual rows before grouping and can't use aggregates. HAVING filters groups after GROUP BY using aggregate conditions.
</details>

<details><summary>Why prefer NOT EXISTS over NOT IN?</summary>
If the subquery returns any NULL, NOT IN evaluates to unknown for every row and returns nothing. NOT EXISTS isn't affected by NULLs.
</details>

<details><summary>Find employees earning more than their department average.</summary>
Join each employee to a grouped subquery or CTE of AVG(salary) by department and compare, or use AVG(salary) OVER (PARTITION BY dept) as a window function.
</details>

## Quick revision

- **What it is:** Aggregates (COUNT, SUM, AVG, MIN, MAX) collapse rows into groups.
- Every selected column must be in GROUP BY or inside an aggregate.
- `COUNT(*)` counts rows. `COUNT(col)` skips NULLs. `COUNT(DISTINCT col)` counts unique values.
- **WHERE vs HAVING**: WHERE runs before grouping and can't use aggregates. HAVING runs after.
- A **correlated** subquery references the outer row. Conceptually it runs per row, but optimizers usually rewrite it as a join.
