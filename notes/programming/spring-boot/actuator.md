# Actuator & Observability

> **Spring Boot Actuator** adds production endpoints (health, metrics, info, loggers, thread dumps). **Micrometer** is the metrics facade that exports to Prometheus, CloudWatch, Datadog and more, and **Micrometer Tracing** adds distributed traces.

## Setup
```xml
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-actuator</artifactId></dependency>
<dependency><groupId>io.micrometer</groupId><artifactId>micrometer-registry-prometheus</artifactId></dependency>
```
```yaml
management:
  endpoints.web.exposure.include: health,info,prometheus,metrics
  endpoint.health:
    probes.enabled: true          # /actuator/health/liveness and /readiness
    show-details: when_authorized
  metrics.tags.application: ${spring.application.name}
```

## Key endpoints
| Endpoint | Use |
|---|---|
| `/actuator/health` | UP/DOWN with components (db, disk, redis) |
| `/actuator/health/liveness`, `/readiness` | Kubernetes probes |
| `/actuator/prometheus` | Metrics in Prometheus format |
| `/actuator/metrics/{name}` | Inspect one metric |
| `/actuator/loggers` | Change log level at runtime |
| `/actuator/info` | Build/git info |
| `/actuator/threaddump`, `/heapdump` | Diagnostics (protect!) |

## Built-in metrics
`http.server.requests` (count, latency percentiles by uri/status), `jvm.memory.used`, `jvm.gc.pause`, `hikaricp.connections.active`, `process.cpu.usage`, Tomcat threads, cache hit ratio.

## Custom metrics
```java
@Service
class CheckoutService {
  private final Counter orders; private final Timer paymentTimer;
  CheckoutService(MeterRegistry reg) {
    orders = Counter.builder("orders.placed").tag("channel", "web").register(reg);
    paymentTimer = Timer.builder("payment.latency").publishPercentileHistogram().register(reg);
  }
  void checkout() { paymentTimer.record(() -> gateway.charge()); orders.increment(); }
}
```
Or `@Observed(name = "checkout")` to get a timer **and** a trace span.

## Custom health indicator
```java
@Component
class PaymentHealth implements HealthIndicator {
  public Health health() { return gateway.ping() ? Health.up().build() : Health.down().withDetail("gateway", "timeout").build(); }
}
```
Be careful: put only **local** checks in liveness; external dependencies belong in readiness (or nowhere) to avoid restart storms.

## Security
Expose actuator on a separate management port or restrict it; never expose heapdump/env publicly.

## Real-world view
Prometheus scrapes `/actuator/prometheus` every 15 s, Grafana dashboards show RED metrics per endpoint, Kubernetes uses liveness/readiness groups, traces flow to Tempo/Jaeger via OpenTelemetry.

## Interview questions
<details><summary>Liveness vs readiness?</summary>Liveness: is the process healthy or should it be restarted? Readiness: can it accept traffic right now? A failing readiness removes the pod from load balancing without restarting it.</details>
<details><summary>What is Micrometer?</summary>A vendor-neutral metrics API (like SLF4J for metrics) with registries for Prometheus, CloudWatch, Datadog and others.</details>
<details><summary>Counter vs Gauge vs Timer?</summary>Counter only increases; gauge is a current value that goes up and down; timer records durations and counts.</details>

## Quick recap
- Actuator = health, metrics, info, loggers.
- Micrometer exports metrics; add custom counters/timers.
- Separate liveness and readiness; secure the endpoints.
