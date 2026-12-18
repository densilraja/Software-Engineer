# Views & Materialized Views

> A **view** is a saved SELECT that behaves like a virtual table. It stores no data and runs its query each time you use it. A **materialized view** stores the query's result physically and must be **refreshed**. You trade freshness for speed.

## Views
```sql
CREATE VIEW active_customer_orders AS
SELECT c.id AS customer_id, c.name, o.id AS order_id, o.amount_paise, o.created_at
FROM customer c
JOIN orders o ON o.customer_id = c.id
WHERE o.status <> 'CANCELLED';

SELECT name, SUM(amount_paise) FROM active_customer_orders GROUP BY name;
```
Uses:
- **Simplify** complex joins for reports and other teams.
- **Security**: grant access to a view that hides columns (salary, PAN) or rows, but not to the base table.
- **Stable interface**: rename or split tables underneath without breaking consumers.

The optimizer merges the view's SQL into your query, so there's usually no performance penalty, and also no gain.

## Updatable views
Simple views (one table, no aggregates/DISTINCT/GROUP BY) can accept INSERT/UPDATE/DELETE. `WITH CHECK OPTION` rejects writes that would fall outside the view's WHERE clause.
```sql
CREATE VIEW india_customers AS
SELECT * FROM customer WHERE country = 'IN'
WITH CHECK OPTION;
```

## Materialized views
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

## Comparison
| | View | Materialized view | Table |
|---|---|---|---|
| Stores data | No | Yes (snapshot) | Yes |
| Always fresh | Yes | No, until refresh | You maintain it |
| Read speed | Same as the query | Fast | Fast |
| Use | Abstraction, security | Dashboards, heavy aggregates | Source of truth |

## Interview questions
<details><summary>View vs materialized view?</summary>A view is a stored query executed on each access, so it's always current but no faster. A materialized view stores the result, so it's fast and indexable but stale until refreshed.</details>
<details><summary>How can views help security?</summary>Grant users SELECT on a view exposing only allowed columns and rows, and no access to the underlying table.</details>

## Quick recap
A view is a saved query: always fresh, used for abstraction and security. A materialized view is a stored result: fast, but refresh it.
