# SQL & Joins

> **Level:** Beginner · SQL is declarative: you describe what you want and the optimizer decides how.

## In one line

SQL is declarative: you describe what you want and the optimizer decides how.

## Real-life analogy

A `JOIN` is like placing two register books side by side, one listing student names and roll numbers, the other listing roll numbers and exam marks, and matching them on roll number.

## Why it exists

- **Without it:** Without **SQL & Joins**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** SQL is declarative: you describe what you want and the optimizer decides how.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Logical order**

1. **FROM + JOIN** → **WHERE** (`joined rows`): Tables are combined first.
2. **WHERE** → **GROUP BY** (`placed_at ≥ 2026`): WHERE removes individual rows.
3. **GROUP BY** → **HAVING** (`groups`): Rows are bucketed per customer and aggregates computed.
4. **HAVING** → **SELECT** (`COUNT > 1 only`): HAVING filters whole groups.
5. **SELECT** → **ORDER BY / LIMIT** (`project columns`): Then sort and limit.

**INNER vs LEFT**

6. **customers** → **orders** (`INNER JOIN on customer_id`): Only customers with at least one order match.
7. **orders** → **Result** (`Asha 2, Ravi 1`): Meena has no orders, so she disappears.
8. **customers** → **orders** (`LEFT JOIN`): Keep every left row; fill right side with NULL when there's no match.
9. **orders** → **Result** (`Asha 2, Ravi 1, Meena 0`): COUNT(o.id) counts non-NULL values, so Meena gets 0.

## Small example

```sql
-- Minimal example: SQL & Joins
SELECT customer_id, SUM(total) AS spent
FROM orders
WHERE placed_at >= DATE '2026-01-01'
GROUP BY customer_id
HAVING SUM(total) > 10000;     -- HAVING filters groups, WHERE filters rows
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Logical order of a SELECT

```text
FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT/OFFSET
```
That's why you can't use a SELECT alias in WHERE, but can in ORDER BY.

### Joins

| Join | Returns |
|---|---|
| **INNER JOIN** | Rows with a match in both tables |
| **LEFT JOIN** | All left rows; right columns NULL when no match |
| RIGHT JOIN | Mirror of left |
| FULL OUTER JOIN | All rows from both, NULLs where no match |
| CROSS JOIN | Cartesian product |
| Self join | Table joined with itself (employee → manager) |
| Semi / anti join | `EXISTS` / `NOT EXISTS` |

```sql
-- customers and their order count, including customers with no orders
SELECT c.name, COUNT(o.id) AS orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.name
ORDER BY orders DESC;

-- customers who never ordered (anti join)
SELECT c.* FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);
```
Gotcha: a condition on the right table in WHERE (`WHERE o.status='PAID'`) turns a LEFT JOIN into an inner join; put it in the ON clause instead.

### Window functions

```sql
-- top 3 orders per customer
SELECT * FROM (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC) AS rn
  FROM orders o) t
WHERE rn <= 3;

-- running total and second-highest salary
SELECT day, revenue, SUM(revenue) OVER (ORDER BY day) AS running FROM daily_sales;
SELECT DISTINCT salary FROM emp ORDER BY salary DESC OFFSET 1 LIMIT 1;
```
| Function | Use |
|---|---|
| ROW_NUMBER / RANK / DENSE_RANK | Ranking with/without gaps |
| LAG / LEAD | Previous/next row value |
| SUM/AVG OVER | Running totals, moving averages |

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- `NULL` semantics: `= NULL` is never true; use `IS NULL`; `COUNT(col)` skips NULLs, `COUNT(*)` doesn't.
- Skipping the basics of **SQL & Joins** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **SQL & Joins** locally.

## Interview corner

<details><summary>WHERE vs HAVING?</summary>
WHERE filters rows before grouping; HAVING filters groups after aggregation.
</details>

<details><summary>Find the second highest salary.</summary>
SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp), or DENSE_RANK() = 2.
</details>

<details><summary>LEFT JOIN with a filter on the right table?</summary>
Put the filter in ON to keep unmatched left rows; in WHERE it removes them.
</details>

## Quick revision

- **What it is:** SQL is declarative: you describe what you want and the optimizer decides how.
- FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
- Inner = matches only; left = all left rows.
- Window functions solve top-N per group, running totals and rankings.
- `UNION` (dedupe) vs `UNION ALL` (faster, keeps duplicates).

<details><summary>Quick comparison table (extra reference)</summary>

| Join | Returns |
|---|---|
| **INNER JOIN** | Rows with a match in both tables |
| **LEFT JOIN** | All left rows; right columns NULL when no match |
| RIGHT JOIN | Mirror of left |
| FULL OUTER JOIN | All rows from both, NULLs where no match |
| CROSS JOIN | Cartesian product |
| Self join | Table joined with itself (employee → manager) |
| Semi / anti join | `EXISTS` / `NOT EXISTS` |

</details>
