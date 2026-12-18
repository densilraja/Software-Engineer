# Logging & Observability

> Observability lets you ask why your system is failing purely from its external outputs — unifying structured logs, numeric metrics (Prometheus) and distributed traces (OpenTelemetry) in Grafana.

## The three pillars

| Pillar | What it answers | Typical tools |
|---|---|---|
| **Metrics** | *Is* something broken? (trends, alerts) | [Prometheus](#lesson=prometheus), Micrometer, CloudWatch |
| **Logs** | *What* happened on a specific event? | SLF4J/Logback, ELK/EFK, Grafana Loki |
| **Traces** | *Where* did time/errors go across services? | OpenTelemetry, Jaeger, Zipkin, Tempo |

## Runnable example

```json
{"ts":"2026-12-18T14:20:01Z","level":"ERROR","service":"orders","traceId":"4bf92f3577b34da6","orderId":"o-42","msg":"Payment timeout after 2000ms"}
```

## Common pitfalls (watch out)

- **Watch out:** Logs, metrics and traces in isolated silos slow down incidents — always inject the same traceId into logs so you can jump straight from a Grafana metric spike to the exact trace and log lines.

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints

## Interview questions

<details><summary>What is the difference between monitoring and observability?</summary>
Monitoring alerts you on *known* failure modes (e.g. CPU > 90%). Observability gives you rich, structured telemetry (logs, metrics, traces) to investigate *unknown* novel failures.
</details>

## Quick recap

- Metrics = alert & spot spikes · Traces = pinpoint slow hop · Logs = inspect exact error.
- Correlate everything with a shared `traceId` (W3C traceparent).
- Pair this topic with Prometheus and Grafana.
