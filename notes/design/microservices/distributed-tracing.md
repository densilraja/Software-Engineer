# Distributed Tracing

> **Level:** Advanced · One user request may cross a gateway, five services, a queue and two databases.

## In one line

One user request may cross a gateway, five services, a queue and two databases.

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **Distributed Tracing**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** One user request may cross a gateway, five services, a queue and two databases.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Browser** → **Gateway** (`request`): No trace context yet.
2. **Gateway** (`new trace id 4bf9…, root span`): The first instrumented hop starts the trace.
3. **Gateway** → **order-service** (`traceparent: 00-4bf9…-a1-01`): Context is injected into the HTTP header.
4. **order-service** → **PostgreSQL** (`child span: SELECT customer`): JDBC instrumentation records the query (12 ms).
5. **order-service** → **payment-service** (`traceparent: 00-4bf9…-b7-01`): Same trace id, new parent span id.
6. **payment-service** (`span 610 ms (bank API slow)`): Each service records its own spans.

## Small example

```yaml
management:
  tracing.sampling.probability: 0.1
  otlp.tracing.endpoint: http://otel-collector:4318/v1/traces
logging.pattern.level: "%5p [${spring.application.name},%X{traceId},%X{spanId}]"
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Concepts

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

### Waterfall view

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

### Spring Boot setup (Micrometer Tracing + OpenTelemetry)

```xml
<dependency><groupId>io.micrometer</groupId><artifactId>micrometer-tracing-bridge-otel</artifactId></dependency>
<dependency><groupId>io.opentelemetry</groupId><artifactId>opentelemetry-exporter-otlp</artifactId></dependency>
```
RestClient, WebClient, Kafka templates and JDBC (with instrumentation) propagate context automatically. Trace ids in logs link logs ↔ traces.

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Skipping the basics of **Distributed Tracing** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Distributed Tracing** locally.
- Copying a snippet from the internet without checking how **Distributed Tracing** behaves under real production load.

## Interview corner

<details><summary>How does a trace id travel across services?</summary>
Instrumented clients inject it into outgoing HTTP headers (traceparent) or message headers; servers extract it and create child spans.
</details>

<details><summary>Head vs tail sampling?</summary>
Head sampling decides at the start (cheap, may miss rare errors); tail sampling decides after seeing the whole trace (can keep all slow/error traces, needs a collector buffer).
</details>

<details><summary>Explain Distributed Tracing in simple words.</summary>
One user request may cross a gateway, five services, a queue and two databases. Think of it like this: Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall…
</details>

## Quick revision

- **What it is:** One user request may cross a gateway, five services, a queue and two databases.
- Trace = tree of spans sharing a trace id.
- Propagate context via W3C traceparent.
- OpenTelemetry → collector → Tempo/Jaeger; put trace ids in logs.
- **Watch out:** Skipping the basics of Distributed Tracing and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Term | Meaning |
|---|---|
| **Trace** | Whole journey of one request (tree of spans) |
| **Span** | One unit of work: name, start, duration, attributes, status |
| Parent / child | Nesting of spans (HTTP call → DB query) |
| **Context propagation** | Passing trace id + span id in headers/messages |
| Sampling | Keeping a fraction of traces (head or tail based) |

</details>
