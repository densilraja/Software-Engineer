# Traces with Tempo

> A **trace** follows one request across services as a tree of **spans** (service, operation, duration, attributes). **OpenTelemetry** instruments apps and exports spans; **Tempo** stores them cheaply in object storage, indexed by trace ID; Grafana shows the waterfall and links it to metrics and logs.

## Flow
```
Request → gateway (root span, traceId abc) → orders (child span) → payments (child span) → DB span
Context propagated in the W3C header:  traceparent: 00-abc…-span…-01
Apps → OTLP → OpenTelemetry Collector / Grafana Alloy → Tempo (S3)
```

## Instrumenting Spring Boot
```xml
<dependency><groupId>io.micrometer</groupId><artifactId>micrometer-tracing-bridge-otel</artifactId></dependency>
<dependency><groupId>io.opentelemetry</groupId><artifactId>opentelemetry-exporter-otlp</artifactId></dependency>
```
```yaml
management:
  tracing.sampling.probability: 0.1        # sample 10%
  otlp.tracing.endpoint: http://alloy:4318/v1/traces
logging.pattern.level: "%5p [${spring.application.name},%X{traceId},%X{spanId}]"
```
Or attach the OpenTelemetry Java agent with zero code changes.

## Querying (TraceQL)
```
{ resource.service.name = "orders" && duration > 2s }
{ span.http.status_code >= 500 } | count() > 1
```

## Correlation — the real superpower
- **Metrics → traces**: exemplars attach a traceId to histogram samples; click a latency spike dot → the exact slow trace.
- **Traces → logs**: from a span, open Loki filtered by `traceId`.
- **Logs → traces**: derived field turns `traceId=…` in a log line into a Tempo link.
- **Service graph / span metrics**: Tempo can generate RED metrics and a dependency map from spans.

## Sampling
Head sampling (decide at start, e.g. 10%) is cheap; tail sampling in the collector keeps all errors and slow traces.

## Interview questions
<details><summary>Trace vs span?</summary>A trace is the whole request journey; spans are its timed operations, linked by parent IDs and sharing the trace ID.</details>
<details><summary>How do you go from a latency alert to the root cause?</summary>Open the latency panel, click an exemplar to the slow trace in Tempo, find the longest span, then jump to that service's logs for the same traceId.</details>

## Quick recap
OTel instruments, Tempo stores, TraceQL finds. Exemplars and traceId links tie metrics, logs and traces together.
