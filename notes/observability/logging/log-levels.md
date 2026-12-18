# Log Levels & Best Practices

> Use consistent log levels so production stays calm, affordable, and signal-rich — and reserve ERROR for actionable failures.

## Levels (least → most severe)

| Level | When to use | Prod default? |
|---|---|---|
| `TRACE` | Ultra-fine loop/method tracing | Off |
| `DEBUG` | Diagnostic details for local dev | Off |
| `INFO` | Normal business milestones (started, order created) | **On** |
| `WARN` | Unexpected but handled (retry succeeded, fallback used) | **On** |
| `ERROR` | Operation failed and needs attention | **On** |

## Runnable example

```bash
# Temporarily raise a logger to DEBUG without restarting (Spring Actuator)
curl -X POST http://localhost:8080/actuator/loggers/com.acme.orders \
  -H 'Content-Type: application/json' -d '{"configuredLevel":"DEBUG"}'
```

## Common pitfalls (watch out)

- **Watch out:** Don't log 4xx client validation errors as ERROR — they flood your error alerts and hide real 5xx bugs. Log them at INFO or DEBUG.
- **Watch out:** Avoid logging AND rethrowing the exact same exception at every layer (creates 5 duplicate stack traces per failure).

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints

## Interview questions

<details><summary>Why should you avoid logging the same exception multiple times?</summary>
It multiplies log volume, inflates error counters, and confuses responders. Log once at the boundary (e.g. @ControllerAdvice or consumer top level).
</details>

## Quick recap

- TRACE < DEBUG < INFO < WARN < ERROR.
- Prod runs at INFO; toggle DEBUG dynamically via Actuator when needed.
