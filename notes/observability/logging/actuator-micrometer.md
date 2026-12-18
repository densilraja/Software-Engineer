# Spring Boot Actuator & Micrometer

> **Level:** Intermediate · Spring Boot Actuator exposes production-ready operational endpoints (/health, /prometheus), while Micrometer is the vendor-neutral metrics facade feeding Prometheus and…

## In one line

Spring Boot Actuator exposes production-ready operational endpoints (/health, /prometheus), while Micrometer is the vendor-neutral metrics facade feeding Prometheus and…

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Spring Boot Actuator & Micrometer**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Spring Boot Actuator exposes production-ready operational endpoints (/health, /prometheus), while Micrometer is the vendor-neutral metrics facade feeding Prometheus and…

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Prometheus** → **Spring Boot** (`GET /prometheus`): Prometheus pulls JVM, HikariCP and HTTP metrics every 15s.
2. **Spring Boot** → **Prometheus** (`text exposition`): Micrometer formats counters, gauges and timers.
3. **Prometheus** → **Grafana** (`PromQL query`): Grafana visualizes RED metrics and error budgets.

## Small example

```yaml
# application.yml
management:
  endpoints:
    web:
      exposure:
        include: health,info,prometheus
  endpoint:
    health:
      probes:
        enabled: true   # /actuator/health/liveness & readiness
```

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

## Real project use

When a customer says **'my UPI payment went through but my order failed'**, this lets on-call engineers trace the exact error in under a minute.

## Common mistakes

- Never expose `/actuator/env`, `/heapdump`, or `/beans` to the public internet — they can leak secrets and memory contents. Bind Actuator to an internal port or protect it with Spring Security.
- Skipping the basics of **Spring Boot Actuator & Micrometer** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Boot Actuator & Micrometer** locally.

## Interview corner

<details><summary>What is the difference between liveness and readiness probes in Actuator?</summary>
Liveness checks if the process is stuck (failing restarts the container). Readiness checks if it can serve traffic right now (e.g. DB reachable; failing removes it from the Service without restarting).
</details>

<details><summary>Explain Spring Boot Actuator & Micrometer in simple words.</summary>
Spring Boot Actuator exposes production-ready operational endpoints (/health, /prometheus), while Micrometer is the vendor-neutral metrics facade feeding Prometheus and… Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

<details><summary>When would you use Spring Boot Actuator & Micrometer in a real backend project?</summary>
When a customer says 'my UPI payment went through but my order failed', this lets on-call engineers trace the exact error in under a minute. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Spring Boot Actuator exposes production-ready operational endpoints (/health, /prometheus), while Micrometer is the vendor-neutral metrics facade feeding Prometheus and…
- Add spring-boot-starter-actuator + micrometer-registry-prometheus.
- Expose /actuator/prometheus internally for Prometheus to scrape.
- Never expose `/actuator/env`, `/heapdump`, or `/beans` to the public internet — they can leak secrets and memory contents. Bind Actuator to an internal port or protect it with Spring Security.
- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints
