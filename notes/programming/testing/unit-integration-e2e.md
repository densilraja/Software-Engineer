# Unit vs Integration vs E2E

> **Level:** Beginner · Know the exact boundary, speed, and dependencies of each test level so you write the right test for every requirement.

## In one line

Know the exact boundary, speed, and dependencies of each test level so you write the right test for every requirement.

## Real-life analogy

Think of a pilot's pre-flight check—or a quick 'Are you awake?' tap on a friend's shoulder before handing them an urgent call.

## Why it exists

- **Without it:** Without **Unit vs Integration vs E2E**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Know the exact boundary, speed, and dependencies of each test level so you write the right test for every requirement.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **OrderService** → **Mock Repo** (`stubbed call`): Only OrderService executes; the repository is mocked.
2. **REST API** → **Postgres** (`real SQL`): HTTP deserialization, service logic, JPA and Postgres all run together.
3. **Result**: The workflow finishes cleanly and returns the updated state to the caller.

## Small example

```java
// Unit: pure domain calculation
assertEquals(90, discountService.apply(100, VIP));

// Integration: real SQL query via repository
assertThat(orderRepo.findByStatus(PAID)).hasSize(1);
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- Calling an integration test a 'unit test' slows down mvn test for every developer — separate slow tests into *IT.java for Maven Failsafe.
- Skipping the basics of **Unit vs Integration vs E2E** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Unit vs Integration vs E2E** locally.

## Interview corner

<details><summary>When is an integration test better than a unit test?</summary>
When testing SQL syntax, JSON serialization, HTTP routing, transactions, caching, or messaging — bugs in those only appear when real frameworks talk to each other.
</details>

<details><summary>Explain Unit vs Integration vs E2E in simple words.</summary>
Know the exact boundary, speed, and dependencies of each test level so you write the right test for every requirement. Think of it like this: Think of a pilot's pre-flight check—or a quick 'Are you awake?' tap on a friend's shoulder before handing them an urgent call.
</details>

<details><summary>When would you use Unit vs Integration vs E2E in a real backend project?</summary>
Before merging a PR that touches checkout discounts or UPI refunds, these automated checks prove you didn't break existing orders. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Know the exact boundary, speed, and dependencies of each test level so you write the right test for every requirement.
- Unit = isolated, mocked collaborators, milliseconds.
- Integration = real wiring (HTTP/DB/queue), seconds.
- E2E = full user journey across all services, keep minimal.
- Calling an integration test a 'unit test' slows down mvn test for every developer — separate slow tests into *IT.java for Maven Failsafe.

<details><summary>Quick comparison table (extra reference)</summary>

| Dimension | Unit | Integration | End-to-End (E2E) |
|---|---|---|---|
| Scope | Single class / method | 2+ real components (e.g. repo + DB) | Entire deployed system |
| Dependencies | Mocked / stubbed | Real DB/broker (or Testcontainers) | Real environment & UI |
| Speed | 1–10 ms | 100 ms – 5 s | Seconds – minutes |
| Flakiness | Very low | Low–medium | Medium–high |
| Failure localization | Exact line | Component boundary | Broad — needs logs/traces |

</details>
