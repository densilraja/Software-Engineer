# Actuator & Observability

> **Level:** Beginner · Spring Boot Actuator adds production endpoints (health, metrics, info, loggers, thread dumps).

## In one line

Spring Boot Actuator adds production endpoints (health, metrics, info, loggers, thread dumps).

## Real-life analogy

Think of Spring Boot as a smart restaurant manager who wires up the waiters, kitchen, and billing counter automatically so you focus only on cooking.

## Why it exists

- **Without it:** Without **Actuator & Observability**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Spring Boot Actuator adds production endpoints (health, metrics, info, loggers, thread dumps).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Healthy**

1. **Kubelet** → **Actuator** (`GET /health/liveness`): Only checks that the app itself is alive.
2. **Actuator** → **Kubelet** (`200 UP`): No restart needed.
3. **Kubelet** → **Actuator** (`GET /health/readiness`): Can this pod take traffic?
4. **Actuator** → **Health indicators** (`check readiness group`): Indicators in the readiness group run.
5. **Health indicators** → **PostgreSQL** (`SELECT 1`): Database reachable.
6. **Business code** → **MeterRegistry** (`counter.increment()`): Business code records custom metrics.
7. **Prometheus** → **Actuator** (`GET /actuator/prometheus`): Text exposition of all meters: http_server_requests_seconds, orders_placed_total…

**DB outage**

8. **Health indicators** → **PostgreSQL** (`SELECT 1 → timeout`): The database is unreachable.
9. **Actuator** → **Kubelet** (`readiness 503 DOWN`): The pod is removed from the Service endpoints; no traffic routed to it.
10. **Actuator** → **Kubelet** (`liveness still 200`): The pod isn't restarted pointlessly; it becomes ready again when the DB returns.

## Small example

```yaml
management:
  endpoints.web.exposure.include: health,info,prometheus,metrics
  endpoint.health:
    probes.enabled: true          # /actuator/health/liveness and /readiness
    show-details: when_authorized
  metrics.tags.application: ${spring.application.name}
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
  private final Counter orders; private final Timer paymentTimer;
  CheckoutService(MeterRegistry reg) {
    orders = Counter.builder("orders.placed").tag("channel", "web").register(reg);
    paymentTimer = Timer.builder("payment.latency").publishPercentileHistogram().register(reg);
  }
  void checkout() { paymentTimer.record(() -> gateway.charge()); orders.increment(); }
}
```
Or `@Observed(name = "checkout")` to get a timer **and** a trace span.

### Custom health indicator

```java
@Component
class PaymentHealth implements HealthIndicator {
  public Health health() { return gateway.ping() ? Health.up().build() : Health.down().withDetail("gateway", "timeout").build(); }
}
```
Be careful: put only **local** checks in liveness; external dependencies belong in readiness (or nowhere) to avoid restart storms.

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **Actuator & Observability** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Actuator & Observability** locally.
- Copying a snippet from the internet without checking how **Actuator & Observability** behaves under real production load.

## Interview corner

<details><summary>Liveness vs readiness?</summary>
Liveness: is the process healthy or should it be restarted? Readiness: can it accept traffic right now? A failing readiness removes the pod from load balancing without restarting it.
</details>

<details><summary>What is Micrometer?</summary>
A vendor-neutral metrics API (like SLF4J for metrics) with registries for Prometheus, CloudWatch, Datadog and others.
</details>

<details><summary>Counter vs Gauge vs Timer?</summary>
Counter only increases; gauge is a current value that goes up and down; timer records durations and counts.
</details>

## Quick revision

- **What it is:** Spring Boot Actuator adds production endpoints (health, metrics, info, loggers, thread dumps).
- Actuator = health, metrics, info, loggers.
- Micrometer exports metrics; add custom counters/timers.
- Separate liveness and readiness; secure the endpoints.
- **Watch out:** Skipping the basics of Actuator & Observability and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Endpoint | Use |
|---|---|
| `/actuator/health` | UP/DOWN with components (db, disk, redis) |
| `/actuator/health/liveness`, `/readiness` | Kubernetes probes |
| `/actuator/prometheus` | Metrics in Prometheus format |
| `/actuator/metrics/{name}` | Inspect one metric |
| `/actuator/loggers` | Change log level at runtime |
| `/actuator/info` | Build/git info |
| `/actuator/threaddump`, `/heapdump` | Diagnostics (protect!) |

</details>
