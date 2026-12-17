# Distributed Tracing

> One user request may cross a gateway, five services, a queue and two databases. **Distributed tracing** follows it end to end: every hop records a **span** sharing one **trace id**, so you can see where time went and what failed.

## Concepts
| Term | Meaning |
|---|---|
| **Trace** | Whole journey of one request (tree of spans) |
| **Span** | One unit of work: name, start, duration, attributes, status |
| Parent / child | Nesting of spans (HTTP call → DB query) |
| **Context propagation** | Passing trace id + span id in headers/messages |
| Sampling | Keeping a fraction of traces (head or tail based) |

W3C header:
```text
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
             version-trace id (16 bytes)-parent span id-flags (sampled)
```

## Waterfall view
```text
GET /checkout                         ████████████████████ 820 ms
 ├ gateway auth                       ██ 40 ms
 ├ order-service POST /orders         ███████████████ 700 ms
 │  ├ SELECT customer                 █ 12 ms
 │  ├ payment-service /charge         ████████████ 610 ms   ← bottleneck
 │  │   └ bank API                    ███████████ 590 ms
 │  └ kafka publish OrderPlaced       ▏ 3 ms
 └ render                             █ 30 ms
```

## Spring Boot setup (Micrometer Tracing + OpenTelemetry)
```xml
<dependency><groupId>io.micrometer</groupId><artifactId>micrometer-tracing-bridge-otel</artifactId></dependency>
<dependency><groupId>io.opentelemetry</groupId><artifactId>opentelemetry-exporter-otlp</artifactId></dependency>
```
```yaml
management:
  tracing.sampling.probability: 0.1
  otlp.tracing.endpoint: http://otel-collector:4318/v1/traces
logging.pattern.level: "%5p [${spring.application.name},%X{traceId},%X{spanId}]"
```
RestClient, WebClient, Kafka templates and JDBC (with instrumentation) propagate context automatically. Trace ids in logs link logs ↔ traces.

## Pipeline
App (OTel SDK/agent) → **OpenTelemetry Collector** (batch, sample, enrich) → backend: Jaeger, Grafana Tempo, Zipkin, AWS X-Ray, Datadog.

## Three pillars together
Metrics say **something** is wrong (p99 up), traces show **where**, logs (with trace id) explain **why**.

## Interview questions
<details><summary>How does a trace id travel across services?</summary>Instrumented clients inject it into outgoing HTTP headers (traceparent) or message headers; servers extract it and create child spans.</details>
<details><summary>Head vs tail sampling?</summary>Head sampling decides at the start (cheap, may miss rare errors); tail sampling decides after seeing the whole trace (can keep all slow/error traces, needs a collector buffer).</details>

## Quick recap
- Trace = tree of spans sharing a trace id.
- Propagate context via W3C traceparent.
- OpenTelemetry → collector → Tempo/Jaeger; put trace ids in logs.
