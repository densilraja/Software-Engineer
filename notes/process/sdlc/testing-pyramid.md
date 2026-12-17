# Testing Levels & the Testing Pyramid

> Different tests answer different questions at different costs. The **testing pyramid** recommends many fast, cheap **unit tests**, fewer **integration tests**, and a small number of slow **end-to-end tests**.

## Levels
| Level | Scope | Speed | Example |
|---|---|---|---|
| **Unit** | One class/function in isolation | ms | `PriceCalculator` applies GST correctly |
| **Integration** | Several components + real infrastructure | s | Repository against PostgreSQL in Testcontainers |
| **Contract** | API agreement between consumer and provider | s | Pact test that order-service still matches payment API |
| **System / E2E** | Whole application through UI/API | min | Selenium/Playwright checkout flow |
| **Acceptance (UAT)** | Business validates requirements | manual/auto | Finance team verifies invoices |

## The pyramid
```text
        /\        E2E (few, slow, brittle, high confidence per test)
       /  \
      /----\      Integration / contract (some)
     /      \
    /--------\    Unit (many, fast, precise)
```
Anti-pattern: the **ice-cream cone** (mostly manual/E2E tests) → slow feedback, flaky builds.

## Other test types
| Type | Purpose |
|---|---|
| Smoke | Is the build/deploy basically alive? |
| Regression | Did old features break? |
| Performance / load / stress | Latency and capacity (k6, Gatling, JMeter) |
| Security | SAST, DAST, dependency scanning, pen tests |
| Exploratory | Humans hunting for surprises |
| Mutation | Do tests catch injected bugs? (PIT) |

## Black-box vs white-box
Black-box: test behaviour from specs (equivalence partitions, boundary values). White-box: test with knowledge of code (branch/path coverage).

Boundary value example for age 18–60: test 17, 18, 60, 61.

## TDD
Red → Green → Refactor: write a failing test, make it pass simply, then clean up. Produces testable design and a safety net.

## Coverage
Useful to find untested code, not a quality target by itself; 100% line coverage with weak assertions proves little.

## Interview questions
<details><summary>Why have more unit tests than E2E tests?</summary>Unit tests are fast, reliable and pinpoint failures; E2E tests are slow, flaky and expensive, so keep them for critical user journeys.</details>
<details><summary>Integration vs contract tests?</summary>Integration tests check components working together with real dependencies; contract tests verify the agreed API between services without deploying both.</details>
<details><summary>What is boundary value analysis?</summary>Testing at and just outside the edges of valid input ranges, where bugs cluster.</details>

## Quick recap
- Unit → integration/contract → E2E: wide base, narrow top.
- Add performance, security and exploratory testing.
- TDD and good assertions beat coverage numbers.
