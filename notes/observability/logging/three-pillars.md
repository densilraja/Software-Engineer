# Three Pillars of Observability

> Know the strengths, storage cost, and exact role of logs, metrics and traces — and how they connect via traceId.

## Cost & granularity

- **Metrics:** tiny aggregated numbers over time → cheap to store for months, ideal for dashboards & paging (see [Prometheus](#lesson=prometheus)).
- **Traces:** request-scoped DAG of spans across services → moderate cost, typically sampled (e.g. 1–10%, plus 100% of errors).
- **Logs:** verbose discrete event records → highest volume, best for rich error context.

## Runnable example

```text
Alert flow: Metric spike (Prometheus) → Dashboard (Grafana) → Trace (Jaeger) → Log line (ELK/Loki)
```

## Common pitfalls (watch out)

- **Watch out:** Avoid putting high-cardinality values (like userId or traceId) into Prometheus metric labels — they belong in logs and trace span attributes!

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints

## Interview questions

<details><summary>Why can't you just use logs for everything?</summary>
Aggregating numeric percentiles across terabytes of text logs is slow and expensive compared to pre-aggregated time-series metrics.
</details>

## Quick recap

- Metrics = cheap, low cardinality, alerts. Traces = cross-service latency. Logs = exact event details.
