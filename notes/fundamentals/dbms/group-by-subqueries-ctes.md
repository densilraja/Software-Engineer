# GROUP BY, Subqueries & CTEs

> **Level:** Intermediate · Aggregates (COUNT, SUM, AVG, MIN, MAX) collapse rows into groups.

## In one line

Aggregates (COUNT, SUM, AVG, MIN, MAX) collapse rows into groups.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025'—instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **GROUP BY, Subqueries & CTEs**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Aggregates (COUNT, SUM, AVG, MIN, MAX) collapse rows into groups.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **orders** → **WHERE** (`filter rows`): WHERE runs first and can't use aggregates.
2. **WHERE** → **GROUP BY** (`6,200 paid rows`): Rows are bucketed by customer.
3. **GROUP BY** (`COUNT(*), SUM(amount) per customer`): One output row per group.
4. **GROUP BY** → **HAVING** (`1,450 groups`): HAVING filters groups using aggregates.
5. **HAVING** → **Result** (`83 big spenders`): 83 big spenders
6. **orders** → **WITH paid AS (…)** (`paid totals per customer`): A CTE names an intermediate result so the next step can use it.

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
