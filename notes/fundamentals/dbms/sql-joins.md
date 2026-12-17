# SQL & Joins

> SQL is declarative: you describe **what** you want and the optimizer decides **how**. Knowing the logical processing order, the kinds of joins and aggregation/window functions covers most interview and day-to-day needs.

## Logical order of a SELECT
```text
FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT/OFFSET
```
That's why you can't use a SELECT alias in WHERE, but can in ORDER BY.

## Joins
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

## Aggregation
```sql
SELECT customer_id, SUM(total) AS spent
FROM orders
WHERE placed_at >= DATE '2026-01-01'
GROUP BY customer_id
HAVING SUM(total) > 10000;     -- HAVING filters groups, WHERE filters rows
```

## Window functions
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

## Other essentials
- `UNION` (dedupe) vs `UNION ALL` (faster, keeps duplicates).
- CTEs: `WITH recent AS (...) SELECT ...`; recursive CTEs for hierarchies.
- `NULL` semantics: `= NULL` is never true; use `IS NULL`; `COUNT(col)` skips NULLs, `COUNT(*)` doesn't.
- Upsert: `INSERT ... ON CONFLICT (sku) DO UPDATE SET ...` (PostgreSQL).

## Interview questions
<details><summary>WHERE vs HAVING?</summary>WHERE filters rows before grouping; HAVING filters groups after aggregation.</details>
<details><summary>Find the second highest salary.</summary>`SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp)`, or DENSE_RANK() = 2.</details>
<details><summary>LEFT JOIN with a filter on the right table?</summary>Put the filter in ON to keep unmatched left rows; in WHERE it removes them.</details>

## Quick recap
- FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
- Inner = matches only; left = all left rows.
- Window functions solve top-N per group, running totals and rankings.
