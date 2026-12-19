# Logging & Observability

> **Level:** Beginner · Observability lets you ask why your system is failing purely from its external outputs, unifying structured logs, numeric metrics (Prometheus) and distributed traces…

## In one line

Observability lets you ask why your system is failing purely from its external outputs, unifying structured logs, numeric metrics (Prometheus) and distributed traces…

## Real-life analogy

Running a production server without observability is like driving at night with no headlights or dashboard. Metrics are the speedometer, traces are the GPS route, and logs are the dashcam.

## Why it exists

- **Without it:** Without **Logging & Observability**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Observability lets you ask why your system is failing purely from its external outputs, unifying structured logs, numeric metrics (Prometheus) and distributed traces…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Prometheus** → **Grafana** (`p95 spike!`): At 8:05 PM Prometheus fires: checkout p95 latency jumped from 0.4 s to 2.5 s while Ravi is paying for order #48213.
2. **Grafana** → **Jaeger / Tempo** (`open trace`): Exemplar links straight to a slow distributed trace: payments took 2.1 s.
3. **Grafana** → **ELK / Loki** (`filter traceId`): JSON logs for that traceId reveal: 'DB connection pool exhausted'.

## Small example

```json
{"ts":"2026-12-18T14:20:01Z","level":"ERROR","service":"orders","traceId":"4bf92f3577b34da6","orderId":"o-42","msg":"Payment timeout after 2000ms"}
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When a customer says **'my UPI payment went through but my order failed'**, this lets on-call engineers trace the exact error in under a minute.

## Common mistakes

- Logs, metrics and traces in isolated silos slow down incidents: always inject the same traceId into logs so you can jump straight from a Grafana metric spike to the exact trace and log lines.
- Metrics = alert & spot spikes · Traces = pinpoint slow hop · Logs = inspect exact error.
- Skipping the basics of **Logging & Observability** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>What is the difference between monitoring and observability?</summary>
Monitoring alerts you on known failure modes (e.g. CPU > 90%). Observability gives you rich, structured telemetry (logs, metrics, traces) to investigate unknown novel failures.
</details>

<details><summary>Explain Logging & Observability in simple words.</summary>
Observability lets you ask why your system is failing purely from its external outputs: unifying structured logs, numeric metrics (Prometheus) and distributed traces… Think of it like this: Running a production server without observability is like driving at night with no headlights or dashboard.
</details>

<details><summary>When would you use Logging & Observability in a real backend project?</summary>
When a customer says 'my UPI payment went through but my order failed', this lets on-call engineers trace the exact error in under a minute. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Observability lets you ask why your system is failing purely from its external outputs: unifying structured logs, numeric metrics (Prometheus) and distributed traces…
- Metrics = alert & spot spikes · Traces = pinpoint slow hop · Logs = inspect exact error.
- Correlate everything with a shared `traceId` (W3C traceparent).
- Pair this topic with Prometheus and Grafana.
- Logs, metrics and traces in isolated silos slow down incidents: always inject the same traceId into logs so you can jump straight from a Grafana metric spike to the exact trace and log lines.

## Related topics

- [Prometheus](#lesson=prometheus), pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana), dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator), built-in health and metrics endpoints

<details><summary>Quick comparison table (extra reference)</summary>

| Pillar | What it answers | Typical tools |
|---|---|---|
| **Metrics** | *Is* something broken? (trends, alerts) | [Prometheus](#lesson=prometheus), Micrometer, CloudWatch |
| **Logs** | *What* happened on a specific event? | SLF4J/Logback, ELK/EFK, Grafana Loki |
| **Traces** | *Where* did time/errors go across services? | OpenTelemetry, Jaeger, Zipkin, Tempo |

</details>
