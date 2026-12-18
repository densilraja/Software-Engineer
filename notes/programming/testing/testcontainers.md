# Testcontainers

> Testcontainers spins up real, throwaway Docker containers (PostgreSQL, Redis, Kafka) directly from your JUnit tests — eliminating 'works on H2, breaks on Postgres' bugs.

## Why real containers beat H2

In-memory H2 differs from PostgreSQL in JSONB operators, window functions, `ON CONFLICT`, locking semantics, and Flyway/Liquibase migrations. Testcontainers runs the **exact** production image version, maps a random free port, and cleans it up automatically with Ryuk.

## Runnable example

```java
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

## Common pitfalls (watch out)

- **Watch out:** Declare the container as static (singleton pattern) so it starts once per test class/suite instead of restarting on every test method.
- **Watch out:** Always include @AutoConfigureTestDatabase(replace = Replace.NONE) with @DataJpaTest, otherwise Spring silently swaps Postgres back to H2.

## Interview questions

<details><summary>What does @ServiceConnection do in Spring Boot 3.1+?</summary>
It automatically extracts JDBC URL, username and password from the container and registers them as Spring connection details — replacing boilerplate @DynamicPropertySource.
</details>

## Quick recap

- Requires Docker (or compatible runtime) on dev machine and CI runner.
- Use static containers + @ServiceConnection for fast, zero-boilerplate Spring Boot tests.
- Pin image tags (e.g. postgres:16-alpine) to match production.
