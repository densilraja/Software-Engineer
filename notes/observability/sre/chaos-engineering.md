# Chaos Engineering in Practice

> **Level:** Advanced · Intentionally inject small, controlled failures (pod kills, latency, Redis down) during work hours to prove your timeouts, retries, and fallbacks actually work.

## In one line

Intentionally inject small, controlled failures (pod kills, latency, Redis down) during work hours to prove your timeouts, retries, and fallbacks actually work.

## Real-life analogy

A vaccine gives your body a tiny, controlled dose of a virus in daylight so your immune system knows how to fight the real thing at midnight.

## Why it exists

- **Without it:** You configure Resilience4j circuit breakers and timeouts once, never test them under real packet drops, and find out during a real outage that a missing timeout froze every thread.
- **With it:** Controlled experiments (Chaos Mesh / LitmusChaos / AWS FIS) prove your app degrades smoothly while you watch live dashboards with a big red abort button.

## How it works

Each numbered step below matches one move in the animation above.

1. **Chaos Mesh** → **reco-svc** (`inject +500ms`): Simulates slow recommendations service for 2 minutes.
2. **order-api** → **reco-svc** (`timeout 200ms`): Circuit breaker opens and skips recommendations cleanly.
3. **order-api** → **Grafana** (`0% checkout err`): Steady state holds! Orders complete smoothly without reco-svc.

## Small example

```yaml
# Chaos Mesh: inject 500ms latency into payment-svc calls for 2 minutes
apiVersion: chaos-mesh.org/v1alpha1
kind: NetworkChaos
metadata: { name: slow-payments-test, namespace: staging }
spec:
  action: delay
  mode: all
  selector:
    labelSelectors: { app: payment-svc }
  delay: { latency: "500ms" }
  duration: "2m"
```

**Expected output:** Order service's timeout/circuit breaker trips cleanly and serves a graceful fallback without exhausting Tomcat threads.

## Real project use

Before Diwali sale, we run a 5-minute AWS Fault Injection Service experiment killing 1 of 3 EKS nodes in staging to confirm Karpenter + PDBs keep checkout at 0% errors.

## Common mistakes

- Starting chaos experiments in production before you have basic observability, alerts, and an instant kill switch.
- Skipping the hypothesis step — every experiment must state what you EXPECT to happen (e.g. 'checkout stays < 300ms when recommendations pod dies').
- Running wide blast-radius experiments instead of starting with 1 pod in staging.

## Interview corner

<details><summary>What are the 4 steps of a Chaos Engineering experiment?</summary>
1) Define steady state (e.g. p95 < 200ms, 0% 5xx). 2) Hypothesize steady state holds under fault X. 3) Inject minimal blast-radius fault. 4) Verify or fix the weakness you uncovered.
</details>

<details><summary>Is Chaos Engineering just randomly breaking production?</summary>
No! It is disciplined, hypothesis-driven, starts with tiny blast radius (staging or 1 canary pod), and always has an automated abort condition.
</details>

<details><summary>What tools are used for Chaos Engineering on Kubernetes and AWS?</summary>
Chaos Mesh and LitmusChaos for Kubernetes (pod kill, network delay, CPU stress), and AWS Fault Injection Service (FIS) for EC2/RDS/AZ faults.
</details>

## Quick revision

- **Hypothesis first:** State the expected steady-state metric before injecting any fault.
- **Minimize blast radius:** Start on 1 pod in staging before touching production.
- **Abort condition:** Always have a kill switch that stops the fault if real errors spike.
- **Common faults:** Pod kill, network latency/packet drop, dependency down, AZ blackhole.
- **Tools:** Chaos Mesh, LitmusChaos (Kubernetes), AWS FIS (cloud infrastructure).
