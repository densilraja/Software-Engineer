# Testing

> **Level:** Beginner · Automated tests prove your code works today and stays safe to refactor tomorrow.

## In one line

Automated tests prove your code works today and stays safe to refactor tomorrow.

## Real-life analogy

Testing is like taste-testing a spoon of sambar before serving 50 wedding guests. One quick check catches a missing pinch of salt before everyone complains.

## Why it exists

- **Without it:** Without **Testing**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Automated tests prove your code works today and stays safe to refactor tomorrow.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Developer** → **Unit Tests** (`mvn test`): A developer changes the delivery fee rule to ₹40 for orders under 3 km. Fast unit tests run first, without starting Spring.
2. **Unit Tests** → **Integration** (`pass (240/240)`): Integration tests verify real HTTP controllers and PostgreSQL queries via Testcontainers.
3. **Integration** → **JaCoCo Gate** (`jacoco.exec`): JaCoCo checks that branch coverage meets the repository threshold.
4. **JaCoCo Gate** → **E2E Smoke** (`84% OK`): A slim set of end-to-end tests runs against the staging environment.
5. **E2E Smoke** → **Deploy** (`green build`): All quality gates passed, safe to deploy.

## Small example

```bash
# Run all unit tests, integration tests, and generate JaCoCo report
mvn clean verify
# Open coverage report at target/site/jacoco/index.html
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- Avoid chasing 100% coverage with assertion-free tests; test behaviour and edge cases instead of private implementation details.
- Never leave flaky tests ignored in CI: one flaky test trains the whole team to distrust failures.
- Use real databases via Testcontainers for repository/SQL tests instead of H2 when possible.

## Interview corner

<details><summary>What makes a good unit test?</summary>
Follows FIRST: Fast, Independent, Repeatable, Self-validating, and Timely. It tests one behaviour via the public API with no network or disk I/O.
</details>

<details><summary>What is the difference between verification and validation?</summary>
Verification asks 'did we build the product right?' (unit/integration tests against spec). Validation asks 'did we build the right product?' (E2E/UAT against user needs).
</details>

<details><summary>Explain Testing in simple words.</summary>
Automated tests prove your code works today and stays safe to refactor tomorrow. Think of it like this: Testing is like taste-testing a spoon of sambar before serving 50 wedding guests.
</details>

## Quick revision

- **What it is:** Automated tests prove your code works today and stays safe to refactor tomorrow.
- Write mostly unit tests, focused integration tests, and few E2E tests.
- Structure every test with Arrange–Act–Assert (AAA).
- Use real databases via Testcontainers for repository/SQL tests instead of H2 when possible.
- **Unit tests** (JUnit 5 + Mockito): isolate a single class in milliseconds.

<details><summary>Quick comparison table (extra reference)</summary>

| Stage | Tool | Speed | Runs on |
|---|---|---|---|
| Unit | JUnit 5 + Mockito (Surefire) | ms | Every save & PR |
| Slice / Integration | MockMvc + Testcontainers (Failsafe) | seconds | Every PR |
| Coverage gate | JaCoCo | +1 s | PR & main |
| E2E | Playwright / RestAssured | minutes | Staging / nightly |

</details>
