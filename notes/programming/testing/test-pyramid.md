# Test Pyramid

> **Level:** Beginner · The test pyramid (Mike Cohn) recommends many cheap, fast unit tests at the base, fewer integration tests in the middle, and very few slow E2E tests at the top.

## In one line

The test pyramid (Mike Cohn) recommends many cheap, fast unit tests at the base, fewer integration tests in the middle, and very few slow E2E tests at the top.

## Real-life analogy

Think of checking a new car. You check many small nuts and bolts in seconds (unit), test the engine on a stand (integration), and only take a few full highway test drives (E2E).

## Why it exists

- **Without it:** Without **Test Pyramid**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The test pyramid (Mike Cohn) recommends many cheap, fast unit tests at the base, fewer integration tests in the middle, and very few slow E2E tests at the top.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Unit (70%)** (`catch logic bug`): A null-check or rounding error fails instantly in the IDE before you even commit.
2. **Unit (70%)** → **Integration (20%)** (`verify wiring`): Integration tests confirm JSON mapping, SQL queries and Spring security rules.
3. **Integration (20%)** → **E2E (10%)** (`verify checkout`): Keep E2E strictly for high-value journeys like login, search and checkout.

## Small example

```text
/\          E2E (5-10%): slow, brittle, high confidence
       /  \         UI + API + DB + external services
      /----\
     /      \       Integration (20-30%): medium speed
    /--------\      Web layer, DB queries, Kafka, Redis
   /          \
  /____________\    Unit (60-70%): milliseconds, isolated
                    Pure business logic, edge cases
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Test Pyramid.

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- Avoid the ice-cream cone anti-pattern where most coverage lives in brittle browser E2E tests.
- Don't mock everything in integration tests — otherwise you're only testing your own mocks.
- Push each bug's regression test to the lowest pyramid layer that can catch it.
- Watch out for the ice-cream cone anti-pattern.

## Interview corner

<details><summary>Why should unit tests outnumber E2E tests?</summary>
Unit tests run in milliseconds, pinpoint the exact failing line, and rarely flake. E2E tests are orders of magnitude slower and fail for unrelated environment or network issues.
</details>

<details><summary>What is the Testing Trophy / Honeycomb?</summary>
Modern variations (for frontend or thin microservices) that emphasize static checks and fast integration tests when most logic is gluing APIs and databases together.
</details>

<details><summary>Explain Test Pyramid in simple words.</summary>
The test pyramid (Mike Cohn) recommends many cheap, fast unit tests at the base, fewer integration tests in the middle, and very few slow E2E tests at the top. Think of it like this: Think of checking a new car.
</details>

## Quick revision

- **What it is:** The test pyramid (Mike Cohn) recommends many cheap, fast unit tests at the base, fewer integration tests in the middle, and very few slow E2E tests at the top.
- Base: many fast unit tests. Middle: integration tests. Peak: sparse E2E.
- Push each bug's regression test to the lowest pyramid layer that can catch it.
- Watch out for the ice-cream cone anti-pattern.
- Avoid the ice-cream cone anti-pattern where most coverage lives in brittle browser E2E tests.
