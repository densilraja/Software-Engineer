# Testing Levels & Pyramid

> **Level:** Beginner · Different tests answer different questions at different costs.

## In one line

Different tests answer different questions at different costs.

## Real-life analogy

Think of a pilot's pre-flight check: or a quick 'Are you awake?' tap on a friend's shoulder before handing them an urgent call.

## Why it exists

- **Without it:** Without **Testing Levels & Pyramid**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Different tests answer different questions at different costs.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Caught by unit test**

1. **Commit** → **Unit tests** (`CI runs unit tests first`): Cheapest, fastest feedback.
2. **Unit tests** (`PriceCalculatorTest fails`): ₹99.995 rounded wrongly: precise failure message, exact class.
3. **Unit tests** → **Developer fix** (`feedback in 40 s`): Fixed before anyone else is affected.

**Only E2E tests**

4. **Commit** → **E2E** (`no unit tests (ice-cream cone)`): Only slow UI tests exist.
5. **E2E** (`checkout test flaky, rerun…`): 15-minute runs, unclear failure location.
6. **E2E** → **Production** (`edge case not covered`): E2E tests cover few paths; the rounding bug ships.
7. **Production** → **Developer fix** (`found by customers days later`): The most expensive place to find a bug.

## Small example

```text
/\        E2E (few, slow, brittle, high confidence per test)
       /  \
      /----\      Integration / contract (some)
     /      \
    /--------\    Unit (many, fast, precise)
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Testing Levels & Pyramid.

## Real project use

Every two-week sprint on a **real product team** uses this to turn a PM's idea into a tested feature in production.

## Common mistakes

- Skipping the basics of **Testing Levels & Pyramid** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Testing Levels & Pyramid** locally.
- Copying a snippet from the internet without checking how **Testing Levels & Pyramid** behaves under real production load.

## Interview corner

<details><summary>Why have more unit tests than E2E tests?</summary>
Unit tests are fast, reliable and pinpoint failures; E2E tests are slow, flaky and expensive, so keep them for critical user journeys.
</details>

<details><summary>Integration vs contract tests?</summary>
Integration tests check components working together with real dependencies; contract tests verify the agreed API between services without deploying both.
</details>

<details><summary>What is boundary value analysis?</summary>
Testing at and just outside the edges of valid input ranges, where bugs cluster.
</details>

## Quick revision

- **What it is:** Different tests answer different questions at different costs.
- Unit → integration/contract → E2E: wide base, narrow top.
- Add performance, security and exploratory testing.
- TDD and good assertions beat coverage numbers.
- **Watch out:** Skipping the basics of Testing Levels & Pyramid and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Level | Scope | Speed | Example |
|---|---|---|---|
| **Unit** | One class/function in isolation | ms | `PriceCalculator` applies GST correctly |
| **Integration** | Several components + real infrastructure | s | Repository against PostgreSQL in Testcontainers |
| **Contract** | API agreement between consumer and provider | s | Pact test that order-service still matches payment API |
| **System / E2E** | Whole application through UI/API | min | Selenium/Playwright checkout flow |
| **Acceptance (UAT)** | Business validates requirements | manual/auto | Finance team verifies invoices |

</details>
