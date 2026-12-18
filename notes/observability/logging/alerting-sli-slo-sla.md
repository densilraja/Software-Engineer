# Alerting & SLI / SLO / SLA

> Alert on user-facing symptoms (error budget burn rate), not noisy causes (brief CPU spikes). Know SLI, SLO, SLA and error budgets cold.

## SLI vs SLO vs SLA

| Term | Definition | Example |
|---|---|---|
| **SLI** (Indicator) | The actual measured metric | `% of HTTP requests < 200 ms without 5xx` |
| **SLO** (Objective) | Internal target for the SLI | `99.9% over a rolling 30-day window` |
| **SLA** (Agreement) | External legal contract + penalty | `99.5% or customer gets 10% credit` |
| **Error Budget** | `100% - SLO` allowed downtime | `0.1% of 30 days = 43.2 minutes` |

## Runnable example

```yaml
# Prometheus alert rule (symptom-based)
- alert: HighErrorRate
  expr: sum(rate(http_server_requests_seconds_count{status=~"5.."}[5m])) / sum(rate(http_server_requests_seconds_count[5m])) > 0.01
  for: 5m
  labels: { severity: page }
```

## Common pitfalls (watch out)

- **Watch out:** Set your internal SLO stricter than your external SLA so you notice and fix degradation before owing customers credits.

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints

## Interview questions

<details><summary>What happens when a team exhausts its error budget?</summary>
Feature launches pause and engineering focuses on reliability, testing and reducing operational risk until the budget recovers.
</details>

## Quick recap

- SLI = measured · SLO = internal goal · SLA = customer contract.
- 99.9% = 43 min/mo · 99.95% = 21 min/mo · 99.99% = 4.3 min/mo.
