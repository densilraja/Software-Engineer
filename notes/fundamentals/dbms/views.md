# Views & Materialized Views

> **Level:** Intermediate · A view is a saved SELECT that behaves like a virtual table.

## In one line

A view is a saved SELECT that behaves like a virtual table.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Views & Materialized Views**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A view is a saved SELECT that behaves like a virtual table.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**View**

1. **Analyst** → **View** (`SELECT * FROM active_customer_orders`): Looks like a table.
2. **View** → **Base tables** (`expands to the join query`): The optimizer merges the view's SQL into yours.
3. **Base tables** → **Analyst** (`always current rows`): Fresh data, but no faster than the underlying query.

**Materialized view**

4. **Refresh job** → **Materialized view** (`REFRESH MATERIALIZED VIEW CONCURRENTLY`): The heavy aggregate is computed and stored.
5. **Materialized view** → **Base tables** (`scan once per refresh`): Scan once per refresh
6. **Analyst** → **Materialized view** (`dashboard query`): Reads hit the small stored result: milliseconds.
7. **Materialized view** (`stale until next refresh`): Orders placed since the last refresh aren't included yet.

## Small example

```sql
-- Minimal example: Views & Materialized Views
CREATE VIEW active_customer_orders AS
SELECT c.id AS customer_id, c.name, o.id AS order_id, o.amount_paise, o.created_at
FROM customer c
JOIN orders o ON o.customer_id = c.id
WHERE o.status <> 'CANCELLED';

SELECT name, SUM(amount_paise) FROM active_customer_orders GROUP BY name;
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Updatable views

Simple views (one table, no aggregates/DISTINCT/GROUP BY) can accept INSERT/UPDATE/DELETE. `WITH CHECK OPTION` rejects writes that would fall outside the view's WHERE clause.
```sql
CREATE VIEW india_customers AS
SELECT * FROM customer WHERE country = 'IN'
WITH CHECK OPTION;
```

### Materialized views

```sql
CREATE MATERIALIZED VIEW daily_revenue AS
SELECT date_trunc('day', created_at) AS day, SUM(amount_paise) AS revenue
FROM orders WHERE status = 'PAID'
GROUP BY 1;

CREATE UNIQUE INDEX ON daily_revenue(day);
REFRESH MATERIALIZED VIEW CONCURRENTLY daily_revenue;   -- readers aren't blocked (needs unique index)
```
- Reads are fast because the results are precomputed and can be indexed.
- Data is **stale** until refreshed (scheduled job, cron, after ETL).
- Oracle supports fast/incremental refresh with MV logs. PostgreSQL recomputes the whole view.

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- **Stable interface**: rename or split tables underneath without breaking consumers.
- Skipping the basics of **Views & Materialized Views** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Views & Materialized Views** locally.

## Interview corner

<details><summary>View vs materialized view?</summary>
A view is a stored query executed on each access, so it's always current but no faster. A materialized view stores the result, so it's fast and indexable but stale until refreshed.
</details>

<details><summary>How can views help security?</summary>
Grant users SELECT on a view exposing only allowed columns and rows, and no access to the underlying table.
</details>

<details><summary>Explain Views & Materialized Views in simple words.</summary>
A view is a saved SELECT that behaves like a virtual table. Think of it like this: Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and…
</details>

## Quick revision

- **What it is:** A view is a saved SELECT that behaves like a virtual table.
- **Simplify** complex joins for reports and other teams.
- **Security**: grant access to a view that hides columns (salary, PAN) or rows, but not to the base table.
- **Stable interface**: rename or split tables underneath without breaking consumers.
- Reads are fast because the results are precomputed and can be indexed.

<details><summary>Quick comparison table (extra reference)</summary>

| | View | Materialized view | Table |
|---|---|---|---|
| Stores data | No | Yes (snapshot) | Yes |
| Always fresh | Yes | No, until refresh | You maintain it |
| Read speed | Same as the query | Fast | Fast |
| Use | Abstraction, security | Dashboards, heavy aggregates | Source of truth |

</details>
