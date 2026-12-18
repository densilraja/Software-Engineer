# Unit vs Integration vs E2E

> Know the exact boundary, speed, and dependencies of each test level so you write the right test for every requirement.

## Side-by-side comparison

| Dimension | Unit | Integration | End-to-End (E2E) |
|---|---|---|---|
| Scope | Single class / method | 2+ real components (e.g. repo + DB) | Entire deployed system |
| Dependencies | Mocked / stubbed | Real DB/broker (or Testcontainers) | Real environment & UI |
| Speed | 1–10 ms | 100 ms – 5 s | Seconds – minutes |
| Flakiness | Very low | Low–medium | Medium–high |
| Failure localization | Exact line | Component boundary | Broad — needs logs/traces |

## Runnable example

```java
// Unit: pure domain calculation
assertEquals(90, discountService.apply(100, VIP));

// Integration: real SQL query via repository
assertThat(orderRepo.findByStatus(PAID)).hasSize(1);
```

## Common pitfalls (watch out)

- **Watch out:** Calling an integration test a 'unit test' slows down mvn test for every developer — separate slow tests into *IT.java for Maven Failsafe.

## Interview questions

<details><summary>When is an integration test better than a unit test?</summary>
When testing SQL syntax, JSON serialization, HTTP routing, transactions, caching, or messaging — bugs in those only appear when real frameworks talk to each other.
</details>

## Quick recap

- Unit = isolated, mocked collaborators, milliseconds.
- Integration = real wiring (HTTP/DB/queue), seconds.
- E2E = full user journey across all services, keep minimal.
