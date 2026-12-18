# Testing

> Automated tests prove your code works today and stays safe to refactor tomorrow. Combine many fast unit tests, targeted Spring Boot / Testcontainers integration tests, and a handful of end-to-end checks.

## Why automated testing matters

Manual clicking doesn't scale as a codebase grows. A reliable automated suite catches regressions in seconds, documents expected behaviour, and gives you the confidence to refactor and ship multiple times a day.

- **Unit tests** (JUnit 5 + Mockito): isolate a single class in milliseconds.
- **Integration tests** (`@WebMvcTest`, `@DataJpaTest`, Testcontainers): verify HTTP, SQL, serialization and real databases.
- **End-to-end (E2E) tests**: exercise the whole deployed stack on critical user journeys.

## Typical CI pipeline

| Stage | Tool | Speed | Runs on |
|---|---|---|---|
| Unit | JUnit 5 + Mockito (Surefire) | ms | Every save & PR |
| Slice / Integration | MockMvc + Testcontainers (Failsafe) | seconds | Every PR |
| Coverage gate | JaCoCo | +1 s | PR & main |
| E2E | Playwright / RestAssured | minutes | Staging / nightly |

## Runnable example

```bash
# Run all unit tests, integration tests, and generate JaCoCo report
mvn clean verify
# Open coverage report at target/site/jacoco/index.html
```

## Common pitfalls (watch out)

- **Watch out:** Avoid chasing 100% coverage with assertion-free tests; test behaviour and edge cases instead of private implementation details.
- **Watch out:** Never leave flaky tests ignored in CI — one flaky test trains the whole team to distrust failures.

## Interview questions

<details><summary>What makes a good unit test?</summary>
Follows FIRST: Fast, Independent, Repeatable, Self-validating, and Timely. It tests one behaviour via the public API with no network or disk I/O.
</details>

<details><summary>What is the difference between verification and validation?</summary>
Verification asks 'did we build the product right?' (unit/integration tests against spec). Validation asks 'did we build the right product?' (E2E/UAT against user needs).
</details>

## Quick recap

- Write mostly unit tests, focused integration tests, and few E2E tests.
- Structure every test with Arrange–Act–Assert (AAA).
- Use real databases via Testcontainers for repository/SQL tests instead of H2 when possible.
