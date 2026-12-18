# Window Functions

> A **window function** calculates over a set of rows related to the current row, called the **window**, without collapsing the rows the way GROUP BY does. Use them for rankings, top-N per group, running totals and comparing a row with the previous one.

## Syntax
```sql
function(...) OVER (
  PARTITION BY dept          -- restart for each group (optional)
  ORDER BY salary DESC       -- order inside the window
  ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW   -- frame (optional)
)
```

## Ranking
```sql
SELECT name, dept, salary,
       ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) AS rn,
       RANK()       OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS drnk
FROM employee;
```
| salary | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 900 | 1 | 1 | 1 |
| 800 | 2 | 2 | 2 |
| 800 | 3 | 2 | 2 |
| 700 | 4 | **4** | **3** |

## Top-N per group
```sql
SELECT * FROM (
  SELECT name, dept, salary,
         DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS r
  FROM employee
) t
WHERE r <= 3;        -- top 3 salaries in each department
```
Window functions run after WHERE, so you filter on them in an outer query (or with `QUALIFY` in Snowflake/BigQuery).

## Running totals, moving averages
```sql
SELECT order_date, amount,
       SUM(amount) OVER (ORDER BY order_date)                                   AS running_total,
       AVG(amount) OVER (ORDER BY order_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg_7d,
       amount * 100.0 / SUM(amount) OVER ()                                      AS pct_of_total
FROM daily_sales;
```

## LAG / LEAD: compare with neighbours
```sql
SELECT month, revenue,
       LAG(revenue)  OVER (ORDER BY month) AS prev_month,
       revenue - LAG(revenue) OVER (ORDER BY month) AS growth,
       LEAD(revenue) OVER (ORDER BY month) AS next_month
FROM monthly_revenue;
```
Also: `FIRST_VALUE`, `LAST_VALUE`, `NTH_VALUE`, `NTILE(4)` (quartiles), `PERCENT_RANK`, `CUME_DIST`.

## Remove duplicates, keep latest
```sql
DELETE FROM customer_event e
USING (
  SELECT id, ROW_NUMBER() OVER (PARTITION BY customer_id, type ORDER BY created_at DESC) AS rn
  FROM customer_event
) d
WHERE e.id = d.id AND d.rn > 1;
```

## Interview questions
<details><summary>ROW_NUMBER vs RANK vs DENSE_RANK?</summary>ROW_NUMBER gives unique sequential numbers even for ties. RANK gives ties the same number and leaves gaps (1, 2, 2, 4). DENSE_RANK gives ties the same number without gaps (1, 2, 2, 3).</details>
<details><summary>GROUP BY vs window function?</summary>GROUP BY collapses rows into one per group. A window function keeps every row and adds a computed column based on its window.</details>
<details><summary>Find the Nth highest salary.</summary>SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) r FROM employee) t WHERE r = N.</details>

## Quick recap
OVER (PARTITION BY … ORDER BY … frame). Ranking for top-N, SUM/AVG OVER for running totals, LAG/LEAD for row-to-row comparisons. Filter them in an outer query.
