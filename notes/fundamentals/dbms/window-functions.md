# Window Functions

> **Level:** Advanced · A window function calculates over a set of rows related to the current row, called the window, without collapsing the rows the way GROUP BY does.

## In one line

A window function calculates over a set of rows related to the current row, called the window, without collapsing the rows the way GROUP BY does.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Window Functions**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A window function calculates over a set of rows related to the current row, called the window, without collapsing the rows the way GROUP BY does.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Rank**

1. **employee** → **Partition: ENG** (`PARTITION BY dept`): Rows are split into windows per department.
2. **employee** → **Partition: OPS** (`PARTITION BY dept`): The OPS department gets its own window too.
3. **Partition: ENG** → **RANK / DENSE_RANK** (`ORDER BY salary DESC`): Inside each window the rows are ordered and ranked.
4. **RANK / DENSE_RANK** (`ties: RANK skips (4), DENSE_RANK doesn't (3)`): ROW_NUMBER would give 1,2,3,4.
5. **RANK / DENSE_RANK** → **Top 3 per dept** (`outer query filters r ≤ 3`): Window functions run after WHERE, so filter them in an outer query.

**LAG & running total**

6. **Partition: OPS** → **LAG / running SUM** (`LAG(salary) OVER (ORDER BY hired)`): Each row can see the previous row's value…
7. **LAG / running SUM** (`SUM(amount) OVER (ORDER BY day)`): …or a cumulative total, all without GROUP BY.

## Small example

```sql
-- Minimal example: Window Functions
SELECT * FROM (
  SELECT name, dept, salary,
         DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS r
  FROM employee
) t
WHERE r <= 3;        -- top 3 salaries in each department
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Syntax

```sql
function(...) OVER (
  PARTITION BY dept          -- restart for each group (optional)
  ORDER BY salary DESC       -- order inside the window
  ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW   -- frame (optional)
)
```

### Ranking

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

### Running totals, moving averages

```sql
SELECT order_date, amount,
       SUM(amount) OVER (ORDER BY order_date)                                   AS running_total,
       AVG(amount) OVER (ORDER BY order_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg_7d,
       amount * 100.0 / SUM(amount) OVER ()                                      AS pct_of_total
FROM daily_sales;
```

### LAG / LEAD: compare with neighbours

```sql
SELECT month, revenue,
       LAG(revenue)  OVER (ORDER BY month) AS prev_month,
       revenue - LAG(revenue) OVER (ORDER BY month) AS growth,
       LEAD(revenue) OVER (ORDER BY month) AS next_month
FROM monthly_revenue;
```
Also: `FIRST_VALUE`, `LAST_VALUE`, `NTH_VALUE`, `NTILE(4)` (quartiles), `PERCENT_RANK`, `CUME_DIST`.

### Remove duplicates, keep latest

```sql
DELETE FROM customer_event e
USING (
  SELECT id, ROW_NUMBER() OVER (PARTITION BY customer_id, type ORDER BY created_at DESC) AS rn
  FROM customer_event
) d
WHERE e.id = d.id AND d.rn > 1;
```

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **Window Functions** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Window Functions** locally.
- Copying a snippet from the internet without checking how **Window Functions** behaves under real production load.

## Interview corner

<details><summary>ROW_NUMBER vs RANK vs DENSE_RANK?</summary>
ROW_NUMBER gives unique sequential numbers even for ties. RANK gives ties the same number and leaves gaps (1, 2, 2, 4). DENSE_RANK gives ties the same number without gaps (1, 2, 2, 3).
</details>

<details><summary>GROUP BY vs window function?</summary>
GROUP BY collapses rows into one per group. A window function keeps every row and adds a computed column based on its window.
</details>

<details><summary>Find the Nth highest salary.</summary>
SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) r FROM employee) t WHERE r = N.
</details>

## Quick revision

- **What it is:** A window function calculates over a set of rows related to the current row, called the window, without collapsing the rows the way GROUP BY does.
- **Watch out:** Skipping the basics of Window Functions and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `PARTITION BY dept` and finishes at `SUM(amount) OVER (ORDER BY day)`.
- **Remember the analogy:** Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every…
- Practice **Window Functions** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| salary | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 900 | 1 | 1 | 1 |
| 800 | 2 | 2 | 2 |
| 800 | 3 | 2 | 2 |
| 700 | 4 | **4** | **3** |

</details>
