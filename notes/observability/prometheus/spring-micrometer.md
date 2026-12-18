# Spring Boot + Micrometer

> **Level:** Intermediate · Spring Boot Actuator uses Micrometer, a vendor-neutral metrics facade (like SLF4J for metrics).

## In one line

Spring Boot Actuator uses Micrometer: a vendor-neutral metrics facade (like SLF4J for metrics).

## Real-life analogy

Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.

## Why it exists

- **Without it:** Without **Spring Boot + Micrometer**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Spring Boot Actuator uses Micrometer, a vendor-neutral metrics facade (like SLF4J for metrics).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **HTTP request** → **CheckoutService** (`checkout()`): Business code runs inside a Timer.
2. **CheckoutService** → **Micrometer** (`timer.record(); failures.increment()`): Custom meters register with the registry.
3. **Auto metrics** → **Micrometer** (`built-in binders`): Actuator auto-registers JVM, HTTP server, datasource metrics.
4. **Micrometer** → **/actuator/prometheus** (`render text format`): The registry exposes everything in Prometheus format.
5. **Prometheus** → **/actuator/prometheus** (`scrape every 15s`): Scrape every 15s
6. **Grafana** → **Prometheus** (`histogram_quantile(0.95, …)`): Latency, throughput and error dashboards for the service.

## Small example

```yaml
management:
  endpoints.web.exposure.include: health,info,prometheus
  metrics:
    tags: { application: orders }          # common tag on every metric
    distribution:
      percentiles-histogram:
        http.server.requests: true          # buckets for histogram_quantile
      slo:
        http.server.requests: 100ms,300ms,1s
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Setup

```xml
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-actuator</artifactId></dependency>
<dependency><groupId>io.micrometer</groupId><artifactId>micrometer-registry-prometheus</artifactId></dependency>
```

### Custom metrics

```java
@Service
class CheckoutService {
    private final Counter failures;
    private final Timer timer;

    CheckoutService(MeterRegistry reg) {
        failures = Counter.builder("checkout_failures_total").tag("reason", "payment").register(reg);
        timer = Timer.builder("checkout_duration").publishPercentileHistogram().register(reg);
    }

    Order checkout(Cart cart) {
        return timer.record(() -> {
            try { return doCheckout(cart); }
            catch (PaymentException e) { failures.increment(); throw e; }
        });
    }
}

// or annotation-based
@Timed(value = "inventory.reserve", histogram = true)
public void reserve(...) { ... }

// gauge for a queue size
Gauge.builder("outbox_pending", outboxRepo, OutboxRepository::countPending).register(reg);
```
Also `@Observed` (Micrometer Observation API) gives metrics + traces together.

### Kubernetes scrape

```yaml
kind: ServiceMonitor
spec:
  selector: { matchLabels: { app: orders } }
  endpoints: [{ port: http, path: /actuator/prometheus }]
```

### Useful queries

```promql
sum by (uri) (rate(http_server_requests_seconds_count{application="orders"}[5m]))
histogram_quantile(0.95, sum by (le) (rate(http_server_requests_seconds_bucket{application="orders"}[5m])))
hikaricp_connections_pending > 0
```

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **Spring Boot + Micrometer** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Boot + Micrometer** locally.
- Copying a snippet from the internet without checking how **Spring Boot + Micrometer** behaves under real production load.

## Interview corner

<details><summary>What is Micrometer?</summary>
A metrics facade for JVM apps; you instrument once with Counter/Timer/Gauge and choose the backend (Prometheus, CloudWatch, Datadog) by adding a registry dependency.
</details>

<details><summary>Why can uri tags explode cardinality?</summary>
If raw paths like /orders/123 were used; Spring uses the route template (/orders/{id}). Avoid custom tags with unbounded values.
</details>

<details><summary>Explain Spring Boot + Micrometer in simple words.</summary>
Spring Boot Actuator uses Micrometer: a vendor-neutral metrics facade (like SLF4J for metrics). Think of it like this: Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.
</details>

## Quick revision

- **What it is:** Spring Boot Actuator uses Micrometer, a vendor-neutral metrics facade (like SLF4J for metrics).
- **Watch out:** Skipping the basics of Spring Boot + Micrometer and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `checkout()` and finishes at `histogram_quantile(0.95, …)`.
- **Remember the analogy:** Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.
- Practice **Spring Boot + Micrometer** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Metric | From |
|---|---|
| `http_server_requests_seconds_*` | Spring MVC/WebFlux (method, uri, status, outcome) |
| `jvm_memory_used_bytes`, `jvm_gc_pause_seconds` | JVM |
| `jvm_threads_live_threads` | JVM |
| `hikaricp_connections_active/pending` | DB pool |
| `process_cpu_usage`, `system_cpu_usage` | Process |
| `kafka_consumer_*`, `cache_gets_total` | Integrations |

</details>
