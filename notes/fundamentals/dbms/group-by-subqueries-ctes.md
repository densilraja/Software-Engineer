# GROUP BY, Subqueries & CTEs

> **Aggregates** (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) collapse rows into groups. **HAVING** filters those groups. **Subqueries** nest one query inside another. **CTEs** (`WITH`) name intermediate results to make complex SQL readable, and recursive CTEs walk hierarchies.

## GROUP BY & HAVING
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

## Subqueries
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

## CTEs (WITH)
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

## Recursive CTE: org chart / category tree
```sql
WITH RECURSIVE chain AS (
  SELECT id, name, manager_id, 1 AS level FROM employee WHERE id = 42      -- anchor
  UNION ALL
  SELECT e.id, e.name, e.manager_id, c.level + 1
  FROM employee e JOIN chain c ON e.id = c.manager_id                      -- step up
)
SELECT * FROM chain;    -- employee 42 and all their managers up to the CEO
```

## Interview questions
<details><summary>WHERE vs HAVING?</summary>WHERE filters individual rows before grouping and can't use aggregates. HAVING filters groups after GROUP BY using aggregate conditions.</details>
<details><summary>Why prefer NOT EXISTS over NOT IN?</summary>If the subquery returns any NULL, NOT IN evaluates to unknown for every row and returns nothing. NOT EXISTS isn't affected by NULLs.</details>
<details><summary>Find employees earning more than their department average.</summary>Join each employee to a grouped subquery or CTE of AVG(salary) by department and compare, or use AVG(salary) OVER (PARTITION BY dept) as a window function.</details>

## Quick recap
GROUP BY + aggregates, HAVING for group filters, EXISTS/IN subqueries (beware NOT IN with NULLs), CTEs for readability, recursive CTEs for trees.
