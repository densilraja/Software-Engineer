# Approaching LLD & HLD Rounds

> A repeatable, time-boxed 45-minute checklist for both Low-Level Design (OOP) and High-Level Design (distributed systems).

## LLD (45 min)

| Time | Step |
|---|---|
| 0–5 min | Clarify scope & core use cases (skip UI/DB unless asked) |
| 5–10 min | Identify nouns (entities) & enums (states) |
| 10–18 min | Define interfaces & design patterns (Strategy, Factory, Observer) |
| 18–38 min | Write clean, idiomatic code for the core workflow + concurrency/locking |
| 38–45 min | Walk through 2 edge cases & how to extend without editing existing classes (OCP) |

## HLD (45 min)

| Time | Step |
|---|---|
| 0–5 min | Functional & non-functional requirements (scale, latency, consistency, availability) |
| 5–10 min | Back-of-the-envelope math (QPS, peak 3×, storage 5 yr, bandwidth) |
| 10–15 min | Core API endpoints + data model (SQL vs NoSQL) |
| 15–25 min | High-level diagram: Client → CDN/LB → Services → Cache → DB → Queue |
| 25–40 min | Deep dive into the 2 hardest bottlenecks (hot keys, sharding, consistency, failures) |
| 40–45 min | Trade-offs, monitoring/alerts, and what breaks first at 10× scale |

## Runnable example

```text
Quick QPS math:
10M DAU × 10 req/day = 100M req/day ÷ 86,400 (~10^5) ≈ 1,000 avg QPS
Peak (3×) ≈ 3,000 QPS
```

## Common pitfalls (watch out)

- **Watch out:** Treat the interviewer as a collaborator, not a judge — narrate your assumptions aloud and check in every 5–10 minutes ('Does this look good before I dive into caching?').

## Interview questions

<details><summary>What should you do if you run out of time in HLD?</summary>
Briefly summarize the remaining components verbally (e.g. 'For observability I'd track RED metrics in Prometheus and add a dead-letter queue for failed retries') rather than leaving the diagram unfinished.
</details>

## Quick recap

- Always drive the clock and check in with the interviewer.
- Start simple (working v1), then evolve only when scale forces a component.
