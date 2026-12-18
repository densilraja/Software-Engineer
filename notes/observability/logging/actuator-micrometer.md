# Spring Boot Actuator & Micrometer

> Spring Boot Actuator exposes production-ready operational endpoints (/health, /prometheus), while Micrometer is the vendor-neutral metrics facade feeding Prometheus and Grafana.

## Runnable example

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

## Common pitfalls (watch out)

- **Watch out:** Never expose `/actuator/env`, `/heapdump`, or `/beans` to the public internet — they can leak secrets and memory contents. Bind Actuator to an internal port or protect it with Spring Security.

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints

## Interview questions

<details><summary>What is the difference between liveness and readiness probes in Actuator?</summary>
Liveness checks if the process is stuck (failing restarts the container). Readiness checks if it can serve traffic right now (e.g. DB reachable; failing removes it from the Service without restarting).
</details>

## Quick recap

- Add spring-boot-starter-actuator + micrometer-registry-prometheus.
- Expose /actuator/prometheus internally for Prometheus to scrape.
