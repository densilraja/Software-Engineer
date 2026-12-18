# SQL Interview Queries & Client Commands

> The queries interviewers ask again and again, each with a working answer, and the `psql` / `mysql` commands you need to practise them. The examples use this schema:
> `employee(id, name, dept_id, manager_id, salary, hired_on)`, `department(id, name)`, `orders(id, customer_id, amount, created_at)`, `customer(id, name, email)`.

## Practice setup (PostgreSQL in Docker)
```bash
docker run -d --name pg -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:16
docker exec -it pg psql -U postgres
```
```sql
CREATE TABLE department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE employee (id INT PRIMARY KEY, name TEXT, dept_id INT REFERENCES department,
                       manager_id INT REFERENCES employee, salary INT, hired_on DATE);
INSERT INTO department VALUES (1,'ENG'),(2,'OPS'),(3,'HR');
INSERT INTO employee VALUES
 (1,'Asha',1,NULL,900,'2019-01-10'),(2,'Ravi',1,1,800,'2020-03-01'),(3,'Meena',1,1,800,'2021-07-15'),
 (4,'John',1,2,700,'2022-02-01'),(5,'Kiran',2,1,650,'2020-05-20'),(6,'Priya',2,5,600,'2023-01-05');
```

## Salaries & ranking
```sql
-- 1. Second highest salary
SELECT MAX(salary) FROM employee WHERE salary < (SELECT MAX(salary) FROM employee);

-- 2. Nth highest salary (N = 3)
SELECT DISTINCT salary FROM employee ORDER BY salary DESC OFFSET 2 LIMIT 1;
-- or
SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) r FROM employee) t WHERE r = 3 LIMIT 1;

-- 3. Highest paid employee in each department
SELECT dept_id, name, salary FROM (
  SELECT e.*, RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) r FROM employee e) t
WHERE r = 1;

-- 4. Top 2 salaries per department
SELECT * FROM (SELECT e.*, DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) r FROM employee e) t
WHERE r <= 2;

-- 5. Employees earning more than their department average
SELECT name, salary, dept_avg FROM (
  SELECT name, salary, AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg FROM employee) t
WHERE salary > dept_avg;

-- 6. Employees earning more than their manager (self join)
SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employee e JOIN employee m ON e.manager_id = m.id
WHERE e.salary > m.salary;

-- 7. Department-wise count, total, average
SELECT d.name, COUNT(e.id) AS staff, SUM(e.salary) AS total, ROUND(AVG(e.salary), 2) AS avg
FROM department d LEFT JOIN employee e ON e.dept_id = d.id
GROUP BY d.name ORDER BY total DESC NULLS LAST;

-- 8. Departments with no employees
SELECT d.* FROM department d
WHERE NOT EXISTS (SELECT 1 FROM employee e WHERE e.dept_id = d.id);
```

## Duplicates
```sql
-- 9. Find duplicate emails
SELECT email, COUNT(*) FROM customer GROUP BY email HAVING COUNT(*) > 1;

-- 10. Show all duplicate rows
SELECT * FROM customer WHERE email IN (SELECT email FROM customer GROUP BY email HAVING COUNT(*) > 1);

-- 11. Delete duplicates, keep the lowest id
DELETE FROM customer c USING customer d
WHERE c.email = d.email AND c.id > d.id;                -- PostgreSQL
-- portable:
DELETE FROM customer WHERE id NOT IN (SELECT MIN(id) FROM customer GROUP BY email);
```

## Orders & customers
```sql
-- 12. Customers who never ordered
SELECT c.* FROM customer c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;

-- 13. Top 5 customers by spend
SELECT c.name, SUM(o.amount) AS spend
FROM orders o JOIN customer c ON c.id = o.customer_id
GROUP BY c.name ORDER BY spend DESC LIMIT 5;

-- 14. Monthly revenue
SELECT date_trunc('month', created_at) AS month, SUM(amount) AS revenue
FROM orders GROUP BY 1 ORDER BY 1;
-- MySQL: DATE_FORMAT(created_at, '%Y-%m')

-- 15. Month-over-month growth %
SELECT month, revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct
FROM (SELECT date_trunc('month', created_at) month, SUM(amount) revenue FROM orders GROUP BY 1) m;

-- 16. Running total of revenue per day
SELECT created_at::date AS day, SUM(amount) AS daily,
       SUM(SUM(amount)) OVER (ORDER BY created_at::date) AS running_total
FROM orders GROUP BY 1 ORDER BY 1;

-- 17. Each customer's latest order
SELECT DISTINCT ON (customer_id) customer_id, id, created_at
FROM orders ORDER BY customer_id, created_at DESC;                 -- PostgreSQL
-- portable: ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC) = 1

-- 18. Customers who ordered in 3 consecutive months
WITH m AS (SELECT DISTINCT customer_id, date_trunc('month', created_at) AS mon FROM orders),
g AS (SELECT customer_id, mon,
             mon - (ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY mon)) * INTERVAL '1 month' AS grp
      FROM m)
SELECT customer_id FROM g GROUP BY customer_id, grp HAVING COUNT(*) >= 3;

-- 19. Second order of every customer
SELECT * FROM (SELECT o.*, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at) rn FROM orders o) t
WHERE rn = 2;
```

## Tricky ones
```sql
-- 20. Missing ids in a sequence (gaps)
SELECT s.i AS missing_id
FROM generate_series((SELECT MIN(id) FROM orders), (SELECT MAX(id) FROM orders)) s(i)
LEFT JOIN orders o ON o.id = s.i WHERE o.id IS NULL;

-- 21. Pivot: count by status as columns
SELECT customer_id,
       COUNT(*) FILTER (WHERE status = 'PAID')      AS paid,
       COUNT(*) FILTER (WHERE status = 'CANCELLED') AS cancelled
FROM orders GROUP BY customer_id;
-- portable: SUM(CASE WHEN status = 'PAID' THEN 1 ELSE 0 END)

-- 22. Employee hierarchy (recursive CTE)
WITH RECURSIVE tree AS (
  SELECT id, name, manager_id, 0 AS depth FROM employee WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name, e.manager_id, t.depth + 1 FROM employee e JOIN tree t ON e.manager_id = t.id)
SELECT repeat('  ', depth) || name AS org_chart FROM tree;

-- 23. Swap two values in a column (M ↔ F) in one UPDATE
UPDATE person SET gender = CASE gender WHEN 'M' THEN 'F' WHEN 'F' THEN 'M' END;

-- 24. Odd / even rows
SELECT * FROM employee WHERE id % 2 = 1;

-- 25. Employees hired in the last 90 days
SELECT * FROM employee WHERE hired_on >= CURRENT_DATE - INTERVAL '90 days';

-- 26. Median salary
SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary) FROM employee;

-- 27. Copy a table structure (no data) / with data
CREATE TABLE employee_backup AS SELECT * FROM employee WITH NO DATA;
CREATE TABLE employee_copy   AS SELECT * FROM employee;

-- 28. Cumulative % of total salary by department
SELECT dept_id, SUM(salary) s, ROUND(100.0 * SUM(salary) / SUM(SUM(salary)) OVER (), 1) AS pct
FROM employee GROUP BY dept_id;

-- 29. Find rows present in A but not in B
SELECT email FROM customer_a EXCEPT SELECT email FROM customer_b;     -- MySQL 8.0.31+: EXCEPT too

-- 30. UNION vs UNION ALL
SELECT city FROM customer UNION SELECT city FROM supplier;       -- removes duplicates (sort/hash)
SELECT city FROM customer UNION ALL SELECT city FROM supplier;   -- keeps all, faster
```

## psql commands (PostgreSQL)
```text
psql -h localhost -U postgres -d shop      connect
\l            list databases          \c shop       connect to database
\dt           list tables             \d orders     describe table (columns, indexes, FKs)
\di           list indexes            \dv           list views
\df           list functions          \du           list roles
\x            expanded output          \timing       show query time
\i file.sql   run a script            \e            edit query in $EDITOR
\copy orders TO 'orders.csv' CSV HEADER   export          \q   quit
pg_dump -U postgres -d shop -F c -f shop.dump      backup
pg_restore -U postgres -d shop_copy shop.dump      restore
```

## mysql commands (MySQL)
```text
mysql -h localhost -u root -p shop          connect
SHOW DATABASES;   USE shop;   SHOW TABLES;
DESCRIBE orders;  SHOW CREATE TABLE orders\G;  SHOW INDEX FROM orders;
SHOW PROCESSLIST; SHOW VARIABLES LIKE 'max_connections';
source file.sql;  exit
mysqldump -u root -p shop > shop.sql          backup
mysql -u root -p shop_copy < shop.sql         restore
```

## Interview questions
<details><summary>How do you find the Nth highest salary?</summary>DENSE_RANK() OVER (ORDER BY salary DESC) and filter rank = N, or SELECT DISTINCT salary ORDER BY salary DESC OFFSET N-1 LIMIT 1.</details>
<details><summary>How do you delete duplicate rows but keep one?</summary>Keep MIN(id) per duplicate key: DELETE … WHERE id NOT IN (SELECT MIN(id) … GROUP BY key), or rank with ROW_NUMBER() and delete rn > 1.</details>

## Quick recap
Ranking → window functions; "never/no" → LEFT JOIN … IS NULL or NOT EXISTS; duplicates → GROUP BY HAVING + MIN(id); hierarchies → recursive CTE; time series → date_trunc + LAG/SUM OVER.
