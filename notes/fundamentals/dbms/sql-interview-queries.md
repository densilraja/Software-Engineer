# SQL Interview Queries & Client Commands

> **Level:** Advanced · The queries interviewers ask again and again, each with a working answer, and the psql / mysql commands you need to practise them.

## In one line

The queries interviewers ask again and again, each with a working answer, and the psql / mysql commands you need to practise them.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **SQL Interview Queries & Client Commands**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The queries interviewers ask again and again, each with a working answer, and the psql / mysql commands you need to practise them.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Top per group**

1. **employee** → **RANK() OVER** (`rank salaries inside each dept`): Window functions keep every row and add a rank.
2. **RANK() OVER** → **Outer WHERE r = 1** (`wrap in subquery`): You can't filter a window function in the same WHERE, so wrap it.
3. **Outer WHERE r = 1** → **ENG: Asha 900** (`r = 1`): One top earner per department (ties included with RANK).

**Delete duplicates**

4. **customer** → **GROUP BY email** (`HAVING COUNT(*) > 1`): First find which emails repeat.
5. **GROUP BY email** → **DELETE id NOT IN (…)** (`keep MIN(id) per email`): Keep MIN(id) per email
6. **DELETE id NOT IN (…)** → **unique emails** (`duplicates removed`): Then add a UNIQUE constraint so it can't happen again.

## Small example

```sql
-- Minimal example: SQL Interview Queries & Client Commands
CREATE TABLE department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE employee (id INT PRIMARY KEY, name TEXT, dept_id INT REFERENCES department,
                       manager_id INT REFERENCES employee, salary INT, hired_on DATE);
INSERT INTO department VALUES (1,'ENG'),(2,'OPS'),(3,'HR');
INSERT INTO employee VALUES
 (1,'Asha',1,NULL,900,'2019-01-10'),(2,'Ravi',1,1,800,'2020-03-01'),(3,'Meena',1,1,800,'2021-07-15'),
 (4,'John',1,2,700,'2022-02-01'),(5,'Kiran',2,1,650,'2020-05-20'),(6,'Priya',2,5,600,'2023-01-05');
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Practice setup (PostgreSQL in Docker)

```bash
docker run -d --name pg -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:16
docker exec -it pg psql -U postgres
```

### Tricky ones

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

### LeetCode SQL warm-ups (from the prep list)

These three are easy, but each hides one trap. The other SQL problems from the list are already above: second and Nth highest salary, rank scores (DENSE_RANK), duplicate emails and employees earning more than their managers.

```sql
-- 31. Recyclable and Low Fat Products (LeetCode 1757): two conditions with AND
SELECT product_id FROM products
WHERE low_fats = 'Y' AND recyclable = 'Y';
-- sample: (0,Y,N) (1,Y,Y) (2,N,Y) (3,Y,Y) (4,N,N)  →  1, 3

-- 32. Find Customer Referee (LeetCode 584): the NULL trap
SELECT name FROM customer
WHERE referee_id IS NULL OR referee_id <> 2;
-- WHERE referee_id <> 2 alone returns only Zack: NULL <> 2 is UNKNOWN, not TRUE,
-- so Will, Jane and Bill (no referee) silently disappear.
-- sample: Will(null) Jane(null) Alex(2) Bill(null) Zack(1) Mark(2)  →  Will, Jane, Bill, Zack

-- 33. Big Countries (LeetCode 595): OR, or UNION of two index-friendly queries
SELECT name, population, area FROM world
WHERE area >= 3000000 OR population >= 25000000;
-- with separate indexes on area and population, some databases run this faster:
SELECT name, population, area FROM world WHERE area >= 3000000
UNION
SELECT name, population, area FROM world WHERE population >= 25000000;
-- sample: Afghanistan, Albania, Algeria, Andorra, Angola  →  Afghanistan, Algeria
```

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **SQL Interview Queries & Client Commands** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **SQL Interview Queries & Client Commands** locally.
- Copying a snippet from the internet without checking how **SQL Interview Queries & Client Commands** behaves under real production load.

## Interview corner

<details><summary>How do you find the Nth highest salary?</summary>
DENSE_RANK() OVER (ORDER BY salary DESC) and filter rank = N, or SELECT DISTINCT salary ORDER BY salary DESC OFFSET N-1 LIMIT 1.
</details>

<details><summary>How do you delete duplicate rows but keep one?</summary>
Keep MIN(id) per duplicate key: DELETE … WHERE id NOT IN (SELECT MIN(id) … GROUP BY key), or rank with ROW_NUMBER() and delete rn > 1.
</details>

<details><summary>Why does WHERE referee_id <> 2 skip customers with no referee?</summary>
SQL uses three-valued logic. NULL <> 2 is UNKNOWN, and WHERE keeps only rows that are TRUE. Add OR referee_id IS NULL, or use COALESCE(referee_id, 0) <> 2 (PostgreSQL also has IS DISTINCT FROM 2).
</details>

<details><summary>Explain SQL Interview Queries & Client Commands in simple words.</summary>
The queries interviewers ask again and again, each with a working answer, and the psql / mysql commands you need to practise them.
</details>

## Quick revision

- **What it is:** The queries interviewers ask again and again, each with a working answer, and the psql / mysql commands you need to practise them.
- **Watch out:** Skipping the basics of SQL Interview Queries & Client Commands and jumping straight into advanced tuning before…
- **In the animation:** starts with `rank salaries inside each dept` and finishes at `duplicates removed`.
- **Remember the analogy:** Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every…
- Practice **SQL Interview Queries & Client Commands** once with a small snippet before moving to the next lesson.

## Full command reference

```sql
CREATE TABLE department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE employee (id INT PRIMARY KEY, name TEXT, dept_id INT REFERENCES department,
                       manager_id INT REFERENCES employee, salary INT, hired_on DATE);
INSERT INTO department VALUES (1,'ENG'),(2,'OPS'),(3,'HR');
INSERT INTO employee VALUES
 (1,'Asha',1,NULL,900,'2019-01-10'),(2,'Ravi',1,1,800,'2020-03-01'),(3,'Meena',1,1,800,'2021-07-15'),
 (4,'John',1,2,700,'2022-02-01'),(5,'Kiran',2,1,650,'2020-05-20'),(6,'Priya',2,5,600,'2023-01-05');
```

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

```text
mysql -h localhost -u root -p shop          connect
SHOW DATABASES;   USE shop;   SHOW TABLES;
DESCRIBE orders;  SHOW CREATE TABLE orders\G;  SHOW INDEX FROM orders;
SHOW PROCESSLIST; SHOW VARIABLES LIKE 'max_connections';
source file.sql;  exit
mysqldump -u root -p shop > shop.sql          backup
mysql -u root -p shop_copy < shop.sql         restore
```
