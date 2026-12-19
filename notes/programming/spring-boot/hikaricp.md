# Connection Pooling & HikariCP

> **Level:** Intermediate · Opening a database connection costs a TCP handshake, TLS, authentication and session setup, which takes 10–100 ms.

## In one line

Opening a database connection costs a TCP handshake, TLS, authentication and session setup, which takes 10–100 ms.

## Real-life analogy

Opening a fresh database connection for every click is like dialling a landline and hanging up after every word. HikariCP keeps 10 open lines ready to share.

## Why it exists

- **Without it:** Without **Connection Pooling & HikariCP**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Opening a database connection costs a TCP handshake, TLS, authentication and session setup, which takes 10–100 ms.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Borrow & return**

1. **PostgreSQL** (`pool opened 3 connections at startup`): The expensive TCP + TLS + auth handshake happens once, not per request.
2. **Request 1** → **conn #1** (`getConnection() ~µs`): The request borrows an idle connection instantly.
3. **conn #1** → **PostgreSQL** (`SELECT … / UPDATE …`): Queries run over the already-open connection.
4. **conn #1** → **Request 1** (`close() → back to pool`): Close() doesn't disconnect.
5. **Request 2** → **conn #1** (`reuse same connection`): Request 2 gets the same physical connection.

**Pool exhausted**

6. **conn #3** (`all 3 busy (slow queries)`): Long transactions or an HTTP call inside @Transactional hold connections.
7. **Request 4** → **conn #3** (`wait up to connectionTimeout`): Request 4 queues.
8. **Request 4** (`timeout → SQLTransientConnectionException`): After 3s it fails fast.
9. **conn #2** → **Request 4** (`connection freed → served`): If one is returned in time, the waiting request gets it.

## Small example

```bash
# Minimal example: Connection Pooling & HikariCP
curl -s localhost:8080/actuator/metrics/hikaricp.connections.active | jq
curl -s localhost:8080/actuator/metrics/hikaricp.connections.pending | jq
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Spring Boot config

```yaml
spring:
  datasource:
    url: jdbc:postgresql://orders-db:5432/orders
    username: app
    password: ${DB_PASSWORD}
    hikari:
      pool-name: orders-pool
      maximum-pool-size: 10        # the most important setting
      minimum-idle: 10             # Hikari recommends fixed-size pools
      connection-timeout: 3000     # ms to wait for a free connection (fail fast)
      max-lifetime: 1800000        # 30 min, below DB/firewall idle kill time
      idle-timeout: 600000
      keepalive-time: 300000
      leak-detection-threshold: 20000   # log a stack trace if a connection is held > 20s
```

### Complete working example: using the pool in code

```java
@Repository
@RequiredArgsConstructor
class ReportDao {
    private final DataSource dataSource;          // HikariDataSource injected by Spring Boot
    private final JdbcTemplate jdbc;              // uses the same pool

    long countPaidOrders() {
        return jdbc.queryForObject("select count(*) from orders where status = 'PAID'", Long.class);
    }

    // Manual JDBC: ALWAYS try-with-resources so the connection returns to the pool
    List<String> topSkus() throws SQLException {
        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement("select sku from order_item group by sku order by sum(qty) desc limit 5");
             ResultSet rs = ps.executeQuery()) {
            List<String> out = new ArrayList<>();
            while (rs.next()) out.add(rs.getString(1));
            return out;
        }                                          // c.close() → returned to pool
    }
}

// Pool without Spring Boot
HikariConfig cfg = new HikariConfig();
cfg.setJdbcUrl("jdbc:postgresql://localhost:5432/shop");
cfg.setUsername("app"); cfg.setPassword("dev");
cfg.setMaximumPoolSize(10);
cfg.setConnectionTimeout(3000);
cfg.setLeakDetectionThreshold(20000);
try (HikariDataSource ds = new HikariDataSource(cfg)) { /* use ds */ }
```
Watch the pool live:

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **Connection Pooling & HikariCP** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Connection Pooling & HikariCP** locally.
- Copying a snippet from the internet without checking how **Connection Pooling & HikariCP** behaves under real production load.

## Interview corner

<details><summary>Why use a connection pool?</summary>
Creating connections is expensive and databases support a limited number. A pool reuses a bounded set of open connections, which cuts latency and protects the database.
</details>

<details><summary>How do you size a HikariCP pool?</summary>
Start small (about cores × 2 on the DB side) and make sure pods × pool size stays below the DB's max connections. Then measure pending threads and query time and adjust. A bigger pool is rarely the fix for slow queries.
</details>

<details><summary>What does connection.close() do with a pool?</summary>
It returns the connection to the pool after resetting its state. The physical connection stays open.
</details>

## Quick revision

- **What it is:** Opening a database connection costs a TCP handshake, TLS, authentication and session setup, which takes 10–100 ms.
- PostgreSQL guideline: `connections ≈ (CPU cores × 2) + effective disk spindles`. A 4-core DB server needs only about 10 connections in total.
- **Total across all app instances** must stay below the DB's `max_connections`. For example, 20 pods × 10 connections = 200.
- More connections than the DB can run in parallel just adds context switching and lock contention, so latency goes **up**.
- Use PgBouncer or RDS Proxy when you have many pods or Lambdas.

<details><summary>Quick comparison table (extra reference)</summary>

| | No pool | Pool |
|---|---|---|
| Per request | Open → query → close (slow) | Borrow (µs) → query → return |
| Under load | Thousands of DB connections → DB falls over | Fixed max, extra requests wait in line |
| DB memory | Each connection uses ~5–10 MB in Postgres | Bounded |

</details>
