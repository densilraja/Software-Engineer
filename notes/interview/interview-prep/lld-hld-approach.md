# Approaching LLD & HLD Rounds

> **Level:** Advanced · A repeatable, time-boxed 45-minute checklist for both Low-Level Design (OOP) and High-Level Design (distributed systems).

## In one line

A repeatable, time-boxed 45-minute checklist for both Low-Level Design (OOP) and High-Level Design (distributed systems).

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Approaching LLD & HLD Rounds**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A repeatable, time-boxed 45-minute checklist for both Low-Level Design (OOP) and High-Level Design (distributed systems).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **0–10m** → **10–15m** (`agree scope`): Confirm 3 core features and target QPS/latency.
2. **10–15m** → **15–25m** (`contract ready`): Define endpoints and table schema.
3. **15–25m** → **25–45m** (`working v1`): Now spend the second half scaling the real bottlenecks.

## Small example

```text
Quick QPS math:
10M DAU × 10 req/day = 100M req/day ÷ 86,400 (~10^5) ≈ 1,000 avg QPS
Peak (3×) ≈ 3,000 QPS
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Approaching LLD & HLD Rounds.

## Real project use

Use this directly in your **actual technical, design, and hiring-manager rounds** to sound calm, structured, and crisp.

## Common mistakes

- Skipping the basics of **Approaching LLD & HLD Rounds** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Approaching LLD & HLD Rounds** locally.
- Copying a snippet from the internet without checking how **Approaching LLD & HLD Rounds** behaves under real production load.

## Interview corner

<details><summary>What should you do if you run out of time in HLD?</summary>
Briefly summarize the remaining components verbally (e.g. 'For observability I'd track RED metrics in Prometheus and add a dead-letter queue for failed retries') rather than leaving the diagram unfinished.
</details>

<details><summary>Explain Approaching LLD & HLD Rounds in simple words.</summary>
A repeatable, time-boxed 45-minute checklist for both Low-Level Design (OOP) and High-Level Design (distributed systems). Think of it like this: Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and…
</details>

<details><summary>When would you use Approaching LLD & HLD Rounds in a real backend project?</summary>
Use this directly in your actual technical, design, and hiring-manager rounds to sound calm, structured, and crisp. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** A repeatable, time-boxed 45-minute checklist for both Low-Level Design (OOP) and High-Level Design (distributed systems).
- Always drive the clock and check in with the interviewer.
- Start simple (working v1), then evolve only when scale forces a component.
- Treat the interviewer as a collaborator, not a judge: narrate your assumptions aloud and check in every 5–10 minutes ('Does this look good before I dive into caching?').
- **Watch out:** Skipping the basics of Approaching LLD & HLD Rounds and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Time | Step |
|---|---|
| 0–5 min | Clarify scope & core use cases (skip UI/DB unless asked) |
| 5–10 min | Identify nouns (entities) & enums (states) |
| 10–18 min | Define interfaces & design patterns (Strategy, Factory, Observer) |
| 18–38 min | Write clean, idiomatic code for the core workflow + concurrency/locking |
| 38–45 min | Walk through 2 edge cases & how to extend without editing existing classes (OCP) |

</details>
