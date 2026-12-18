# Distributed Tracing (OTel)

> A single user click can fan out across 10 microservices. Distributed tracing stitches every hop into one timeline using a shared Trace ID and nested Span IDs.

## Core terms

- **Trace:** entire end-to-end request (identified by `traceId`).
- **Span:** one unit of work (HTTP call, SQL query, Kafka consume) with `spanId`, `parentSpanId`, start time, duration and tags.
- **Context propagation:** W3C `traceparent` HTTP header carries `traceId` & `spanId` between services.
- **OpenTelemetry (OTel):** vendor-neutral SDK & Collector exporting to Jaeger, Zipkin or Grafana Tempo.

## Runnable example

```http
# W3C traceparent header
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
```

## Common pitfalls (watch out)

- **Watch out:** Use tail-based sampling (keep 100% of error/slow traces and ~1–5% of fast 200s) at high traffic to control storage costs.

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints

## Interview questions

<details><summary>What is the difference between head-based and tail-based sampling?</summary>
Head-based decides whether to keep a trace at the very first service (simple, but might drop a trace that fails downstream). Tail-based buffers briefly in the collector and decides after seeing the whole trace.
</details>

## Quick recap

- 1 Trace = tree of Spans sharing one traceId.
- Propagate via W3C traceparent; instrument with OpenTelemetry.
