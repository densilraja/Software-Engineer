# Spring Boot + Micrometer

> Spring Boot Actuator uses **Micrometer** — a vendor-neutral metrics facade (like SLF4J for metrics). Add the Prometheus registry and you get `/actuator/prometheus` with JVM, HTTP, DB pool and custom metrics.

## Setup
```xml
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-actuator</artifactId></dependency>
<dependency><groupId>io.micrometer</groupId><artifactId>micrometer-registry-prometheus</artifactId></dependency>
```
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

## Built-in metrics
| Metric | From |
|---|---|
| `http_server_requests_seconds_*` | Spring MVC/WebFlux (method, uri, status, outcome) |
| `jvm_memory_used_bytes`, `jvm_gc_pause_seconds` | JVM |
| `jvm_threads_live_threads` | JVM |
| `hikaricp_connections_active/pending` | DB pool |
| `process_cpu_usage`, `system_cpu_usage` | Process |
| `kafka_consumer_*`, `cache_gets_total` | Integrations |

## Custom metrics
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

## Kubernetes scrape
```yaml
kind: ServiceMonitor
spec:
  selector: { matchLabels: { app: orders } }
  endpoints: [{ port: http, path: /actuator/prometheus }]
```

## Useful queries
```promql
sum by (uri) (rate(http_server_requests_seconds_count{application="orders"}[5m]))
histogram_quantile(0.95, sum by (le) (rate(http_server_requests_seconds_bucket{application="orders"}[5m])))
hikaricp_connections_pending > 0
```

## Interview questions
<details><summary>What is Micrometer?</summary>A metrics facade for JVM apps; you instrument once with Counter/Timer/Gauge and choose the backend (Prometheus, CloudWatch, Datadog) by adding a registry dependency.</details>
<details><summary>Why can uri tags explode cardinality?</summary>If raw paths like /orders/123 were used; Spring uses the route template (/orders/{id}). Avoid custom tags with unbounded values.</details>

## Quick recap
Actuator + micrometer-registry-prometheus → /actuator/prometheus. Enable histograms, add common tags, create Counter/Timer/Gauge for business metrics.
