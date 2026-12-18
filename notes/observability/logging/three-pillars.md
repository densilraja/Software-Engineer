# Three Pillars of Observability

> **Level:** Beginner · Know the strengths, storage cost, and exact role of logs, metrics and traces — and how they connect via traceId.

## In one line

Know the strengths, storage cost, and exact role of logs, metrics and traces — and how they connect via traceId.

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Three Pillars of Observability**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Know the strengths, storage cost, and exact role of logs, metrics and traces — and how they connect via traceId.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Order Service** → **Metric, Trace Span, Log Line** (`correlate traceId`): One HTTP request emits a metric increment, a span, and structured logs sharing traceId.
2. **Result**: The workflow finishes cleanly and returns the updated state to the caller.
3. **Result**: The workflow finishes cleanly and returns the updated state to the caller.

## Small example

```text
Alert flow: Metric spike (Prometheus) → Dashboard (Grafana) → Trace (Jaeger) → Log line (ELK/Loki)
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Three Pillars of Observability.

## Real project use

When a customer says **'my UPI payment went through but my order failed'**, this lets on-call engineers trace the exact error in under a minute.

## Common mistakes

- Avoid putting high-cardinality values (like userId or traceId) into Prometheus metric labels — they belong in logs and trace span attributes!
- Skipping the basics of **Three Pillars of Observability** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Three Pillars of Observability** locally.

## Interview corner

<details><summary>Why can't you just use logs for everything?</summary>
Aggregating numeric percentiles across terabytes of text logs is slow and expensive compared to pre-aggregated time-series metrics.
</details>

<details><summary>Explain Three Pillars of Observability in simple words.</summary>
Know the strengths, storage cost, and exact role of logs, metrics and traces — and how they connect via traceId. Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

<details><summary>When would you use Three Pillars of Observability in a real backend project?</summary>
When a customer says 'my UPI payment went through but my order failed', this lets on-call engineers trace the exact error in under a minute. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Know the strengths, storage cost, and exact role of logs, metrics and traces — and how they connect via traceId.
- Metrics = cheap, low cardinality, alerts. Traces = cross-service latency. Logs = exact event details.
- **Metrics:** tiny aggregated numbers over time → cheap to store for months, ideal for dashboards & paging (see [Prometheus](#lesson=prometheus)).
- **Traces:** request-scoped DAG of spans across services → moderate cost, typically sampled (e.g. 1–10%, plus 100% of errors).
- **Logs:** verbose discrete event records → highest volume, best for rich error context.

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints
