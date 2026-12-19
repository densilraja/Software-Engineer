# Traces with Tempo

> **Level:** Advanced · A trace follows one request across services as a tree of spans (service, operation, duration, attributes).

## In one line

A trace follows one request across services as a tree of spans (service, operation, duration, attributes).

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Traces with Tempo**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A trace follows one request across services as a tree of spans (service, operation, duration, attributes).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Collect**

1. **Gateway** → **orders** (`traceparent: 00-abc…`): Context propagates through headers.
2. **orders** → **payments** (`same traceId abc`): Each service adds child spans.
3. **payments** → **OTel Collector** (`export spans (OTLP)`): Export spans (OTLP)
4. **OTel Collector** → **Tempo** (`errors + slow`): Tail sampling keeps the interesting ones.

**Investigate**

5. **p99 panel** (`p99 jumps to 2s`): A latency spike on the dashboard.
6. **p99 panel** → **Tempo** (`click exemplar → trace abc`): Exemplars attach trace IDs to metric samples.
7. **Tempo** (`payments span = 1.9s`): The waterfall shows where time went.
8. **Tempo** → **Loki** (`logs for traceId abc`): 'Connection pool exhausted', root cause in three clicks.

## Small example

```yaml
management:
  tracing.sampling.probability: 0.1        # sample 10%
  otlp.tracing.endpoint: http://alloy:4318/v1/traces
logging.pattern.level: "%5p [${spring.application.name},%X{traceId},%X{spanId}]"
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Flow

```
Request → gateway (root span, traceId abc) → orders (child span) → payments (child span) → DB span
Context propagated in the W3C header:  traceparent: 00-abc…-span…-01
Apps → OTLP → OpenTelemetry Collector / Grafana Alloy → Tempo (S3)
```

### Instrumenting Spring Boot

```xml
<dependency><groupId>io.micrometer</groupId><artifactId>micrometer-tracing-bridge-otel</artifactId></dependency>
<dependency><groupId>io.opentelemetry</groupId><artifactId>opentelemetry-exporter-otlp</artifactId></dependency>
```
Or attach the OpenTelemetry Java agent with zero code changes.

### Querying (TraceQL)

```
{ resource.service.name = "orders" && duration > 2s }
{ span.http.status_code >= 500 } | count() > 1
```

## Real project use

Every **on-call engineer's war room** keeps Grafana open to watch live checkout health, latency, and error budgets.

## Common mistakes

- **Metrics → traces**: exemplars attach a traceId to histogram samples; click a latency spike dot → the exact slow trace.
- Skipping the basics of **Traces with Tempo** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Traces with Tempo** locally.

## Interview corner

<details><summary>Trace vs span?</summary>
A trace is the whole request journey; spans are its timed operations, linked by parent IDs and sharing the trace ID.
</details>

<details><summary>How do you go from a latency alert to the root cause?</summary>
Open the latency panel, click an exemplar to the slow trace in Tempo, find the longest span, then jump to that service's logs for the same traceId.
</details>

<details><summary>Explain Traces with Tempo in simple words.</summary>
A trace follows one request across services as a tree of spans (service, operation, duration, attributes). Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

## Quick revision

- **What it is:** A trace follows one request across services as a tree of spans (service, operation, duration, attributes).
- **Metrics → traces**: exemplars attach a traceId to histogram samples; click a latency spike dot → the exact slow trace.
- **Traces → logs**: from a span, open Loki filtered by `traceId`.
- **Logs → traces**: derived field turns `traceId=…` in a log line into a Tempo link.
- **Service graph / span metrics**: Tempo can generate RED metrics and a dependency map from spans.
