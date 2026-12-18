# Test Pyramid

> The test pyramid (Mike Cohn) recommends many cheap, fast unit tests at the base, fewer integration tests in the middle, and very few slow E2E tests at the top.

## The three layers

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

The inverted anti-pattern (the **ice-cream cone**) relies on manual QA and slow UI tests, causing multi-hour pipelines and late bug discovery.

## Runnable example

```text
Rule of thumb: 70% unit · 20% integration · 10% E2E
For microservices, a 'testing honeycomb' puts extra weight on integration/contract tests.
```

## Common pitfalls (watch out)

- **Watch out:** Avoid the ice-cream cone anti-pattern where most coverage lives in brittle browser E2E tests.
- **Watch out:** Don't mock everything in integration tests — otherwise you're only testing your own mocks.

## Interview questions

<details><summary>Why should unit tests outnumber E2E tests?</summary>
Unit tests run in milliseconds, pinpoint the exact failing line, and rarely flake. E2E tests are orders of magnitude slower and fail for unrelated environment or network issues.
</details>

<details><summary>What is the Testing Trophy / Honeycomb?</summary>
Modern variations (for frontend or thin microservices) that emphasize static checks and fast integration tests when most logic is gluing APIs and databases together.
</details>

## Quick recap

- Base: many fast unit tests. Middle: integration tests. Peak: sparse E2E.
- Push each bug's regression test to the lowest pyramid layer that can catch it.
- Watch out for the ice-cream cone anti-pattern.
