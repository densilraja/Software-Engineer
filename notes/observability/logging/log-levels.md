# Log Levels & Best Practices

> **Level:** Beginner · Use consistent log levels so production stays calm, affordable, and signal-rich — and reserve ERROR for actionable failures.

## In one line

Use consistent log levels so production stays calm, affordable, and signal-rich — and reserve ERROR for actionable failures.

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Log Levels & Best Practices**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Use consistent log levels so production stays calm, affordable, and signal-rich — and reserve ERROR for actionable failures.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **DEBUG** (`discarded`): DEBUG/TRACE are skipped with near-zero cost.
2. **INFO / WARN** → **Log Store** (`store`): INFO and WARN are written to stdout.
3. **ERROR** → **Log Store** (`store + page`): ERROR triggers monitoring alerts.

## Small example

```bash
# Temporarily raise a logger to DEBUG without restarting (Spring Actuator)
curl -X POST http://localhost:8080/actuator/loggers/com.acme.orders \
  -H 'Content-Type: application/json' -d '{"configuredLevel":"DEBUG"}'
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When a customer says **'my UPI payment went through but my order failed'**, this lets on-call engineers trace the exact error in under a minute.

## Common mistakes

- Don't log 4xx client validation errors as ERROR — they flood your error alerts and hide real 5xx bugs. Log them at INFO or DEBUG.
- Avoid logging AND rethrowing the exact same exception at every layer (creates 5 duplicate stack traces per failure).
- Skipping the basics of **Log Levels & Best Practices** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why should you avoid logging the same exception multiple times?</summary>
It multiplies log volume, inflates error counters, and confuses responders. Log once at the boundary (e.g. @ControllerAdvice or consumer top level).
</details>

<details><summary>Explain Log Levels & Best Practices in simple words.</summary>
Use consistent log levels so production stays calm, affordable, and signal-rich — and reserve ERROR for actionable failures. Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

<details><summary>When would you use Log Levels & Best Practices in a real backend project?</summary>
When a customer says 'my UPI payment went through but my order failed', this lets on-call engineers trace the exact error in under a minute. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Use consistent log levels so production stays calm, affordable, and signal-rich — and reserve ERROR for actionable failures.
- TRACE < DEBUG < INFO < WARN < ERROR.
- Prod runs at INFO; toggle DEBUG dynamically via Actuator when needed.
- Don't log 4xx client validation errors as ERROR — they flood your error alerts and hide real 5xx bugs. Log them at INFO or DEBUG.
- Avoid logging AND rethrowing the exact same exception at every layer (creates 5 duplicate stack traces per failure).

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints

<details><summary>Quick comparison table (extra reference)</summary>

| Level | When to use | Prod default? |
|---|---|---|
| `TRACE` | Ultra-fine loop/method tracing | Off |
| `DEBUG` | Diagnostic details for local dev | Off |
| `INFO` | Normal business milestones (started, order created) | **On** |
| `WARN` | Unexpected but handled (retry succeeded, fallback used) | **On** |
| `ERROR` | Operation failed and needs attention | **On** |

</details>
