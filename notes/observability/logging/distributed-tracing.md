# Distributed Tracing (OTel)

> **Level:** Advanced · A single user click can fan out across 10 microservices.

## In one line

A single user click can fan out across 10 microservices.

## Real-life analogy

Imagine tracking a courier parcel across 5 hubs using ONE tracking number (`traceId`). You can immediately see which hub held your parcel for 3 days.

## Why it exists

- **Without it:** Without **Distributed Tracing (OTel)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A single user click can fan out across 10 microservices.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Gateway** → **Orders** (`traceparent: 4bf9`): Gateway starts trace 4bf9 and forwards the header.
2. **Orders** → **Payments** (`traceparent: 4bf9`): Orders creates child span B and calls Payments (span C).
3. **Payments** → **Jaeger / Tempo** (`export spans`): All 3 spans assemble into a single latency waterfall.

## Small example

```http
# W3C traceparent header
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
```

**Expected output:** HTTP/1.1 200 OK (with JSON body or expected status header)

## Real project use

When a customer says **'my UPI payment went through but my order failed'**, this lets on-call engineers trace the exact error in under a minute.

## Common mistakes

- Use tail-based sampling (keep 100% of error/slow traces and ~1–5% of fast 200s) at high traffic to control storage costs.
- Skipping the basics of **Distributed Tracing (OTel)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Distributed Tracing (OTel)** locally.

## Interview corner

<details><summary>What is the difference between head-based and tail-based sampling?</summary>
Head-based decides whether to keep a trace at the very first service (simple, but might drop a trace that fails downstream). Tail-based buffers briefly in the collector and decides after seeing the whole trace.
</details>

<details><summary>Explain Distributed Tracing (OTel) in simple words.</summary>
A single user click can fan out across 10 microservices. Think of it like this: Imagine tracking a courier parcel across 5 hubs using ONE tracking number (`traceId`).
</details>

<details><summary>When would you use Distributed Tracing (OTel) in a real backend project?</summary>
When a customer says 'my UPI payment went through but my order failed', this lets on-call engineers trace the exact error in under a minute. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** A single user click can fan out across 10 microservices.
- 1 Trace = tree of Spans sharing one traceId.
- Propagate via W3C traceparent; instrument with OpenTelemetry.
- **Trace:** entire end-to-end request (identified by `traceId`).
- **Span:** one unit of work (HTTP call, SQL query, Kafka consume) with `spanId`, `parentSpanId`, start time, duration and tags.

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints
