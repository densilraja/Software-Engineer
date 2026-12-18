# Testcontainers

> **Level:** Intermediate · Testcontainers spins up real, throwaway Docker containers (PostgreSQL, Redis, Kafka) directly from your JUnit tests — removing 'works on H2, breaks on Postgres' bugs.

## In one line

Testcontainers spins up real, throwaway Docker containers (PostgreSQL, Redis, Kafka) directly from your JUnit tests — removing 'works on H2, breaks on Postgres' bugs.

## Real-life analogy

Testcontainers is like a pop-up food stall for a rehearsal. It spins up a real PostgreSQL kitchen for 10 seconds, lets you run your tests, and packs the whole stall away.

## Why it exists

- **Without it:** Without **Testcontainers**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Testcontainers spins up real, throwaway Docker containers (PostgreSQL, Redis, Kafka) directly from your JUnit tests — removing 'works on H2, breaks on Postgres' bugs.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **JUnit 5** → **Docker** (`start container`): JUnit asks Docker to pull/start postgres:16-alpine on a random port.
2. **Docker** → **Postgres:16** (`ready (54321)`): Container passes its health wait strategy.
3. **JUnit 5** → **Postgres:16** (`Flyway + SQL test`): Real migrations and repository tests run against Postgres.
4. **Ryuk** → **Postgres:16** (`stop & remove`): After the JVM exits, Ryuk guarantees the container is deleted.

## Small example

```java
// Minimal example: Testcontainers
@DataJpaTest
@Testcontainers
@AutoConfigureTestDatabase(replace = Replace.NONE)
class OrderRepoIT {
  @Container @ServiceConnection
  static PostgreSQLContainer<?> pg = new PostgreSQLContainer<>("postgres:16-alpine");

  @Autowired OrderRepository repo;

  @Test void savesAndLoads() {
    assertNotNull(repo.save(new Order("book")).getId());
  }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- Declare the container as static (singleton pattern) so it starts once per test class/suite instead of restarting on every test method.
- Skipping the basics of **Testcontainers** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Testcontainers** locally.

## Interview corner

<details><summary>What does @ServiceConnection do in Spring Boot 3.1+?</summary>
It automatically extracts JDBC URL, username and password from the container and registers them as Spring connection details — replacing boilerplate @DynamicPropertySource.
</details>

<details><summary>Explain Testcontainers in simple words.</summary>
Testcontainers spins up real, throwaway Docker containers (PostgreSQL, Redis, Kafka) directly from your JUnit tests — removing 'works on H2, breaks on Postgres' bugs. Think of it like this: Testcontainers is like a pop-up food stall for a rehearsal.
</details>

<details><summary>When would you use Testcontainers in a real backend project?</summary>
Before merging a PR that touches checkout discounts or UPI refunds, these automated checks prove you didn't break existing orders. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Testcontainers spins up real, throwaway Docker containers (PostgreSQL, Redis, Kafka) directly from your JUnit tests — removing 'works on H2, breaks on Postgres' bugs.
- Requires Docker (or compatible runtime) on dev machine and CI runner.
- Use static containers + @ServiceConnection for fast, zero-boilerplate Spring Boot tests.
- Pin image tags (e.g. postgres:16-alpine) to match production.
- Declare the container as static (singleton pattern) so it starts once per test class/suite instead of restarting on every test method.
