# Behavioral Questions & STAR

> Structure every behavioral answer as Situation (10%), Task (10%), Action (60%), Result (20%) — keeping the spotlight on what YOU did and measurable impact.

## Sample 1: Production outage / biggest mistake

- **S:** During a Friday release, our checkout API p95 latency jumped from 120 ms to 4.5 s and 8% of orders timed out.
- **T:** As on-call engineer, I had to stop customer impact fast and identify the root cause.
- **A:** I rolled back the deployment within 4 minutes using GitHub Actions, then traced the spike via Prometheus + Jaeger to a missing index on a new JPA query causing a full table scan. I added a `CREATE INDEX CONCURRENTLY` migration, wrote a Testcontainers regression check, and updated our PR checklist.
- **R:** Checkout recovered in <5 min; zero lost payments; zero index-related incidents in the next 12 months.

## Sample 2: Disagreeing with a teammate

- **S:** A senior teammate wanted to add Kafka between two low-traffic internal services (5 req/s) to decouple them.
- **T:** Deliver the feature on time without introducing unnecessary operational overhead.
- **A:** I wrote a short 1-page RFC comparing Kafka vs a simple Transactional Outbox + REST/retry, highlighting latency, failure modes, and 2 weeks of setup/monitoring effort. I proposed starting with REST + idempotency key behind an interface so we could swap in Kafka later if volume exceeded 1,000 req/s.
- **R:** The team agreed; we shipped 10 days early with 99.99% reliability.

## Runnable example

```text
Your 5-Story Matrix (prepare 1 story for each row):
1. Hardest bug / production outage
2. Disagreement with a teammate or manager
3. Biggest technical project you owned end-to-end
4. Tight deadline & ambiguous requirements
5. Mentoring / improving team engineering quality
```

## Common pitfalls (watch out)

- **Watch out:** Avoid saying 'we' for the whole answer — interviewers need to know what *you* personally decided, coded, or fixed ('I profiled...', 'I proposed...').

## Interview questions

<details><summary>How long should a STAR answer be?</summary>
2 to 3 minutes. Pause briefly after Result and ask 'Would you like me to dive deeper into the technical fix or the team discussion?'
</details>

## Quick recap

- S (10%) · T (10%) · A (60% — use 'I') · R (20% — use numbers + learning).
- Always end with a concrete metric and what you'd do differently next time.
