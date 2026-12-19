# Alerting & SLI / SLO / SLA

> **Level:** Advanced · Alert on user-facing symptoms (error budget burn rate), not noisy causes (brief CPU spikes).

## In one line

Alert on user-facing symptoms (error budget burn rate), not noisy causes (brief CPU spikes).

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Alerting & SLI / SLO / SLA**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Alert on user-facing symptoms (error budget burn rate), not noisy causes (brief CPU spikes).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **SLI** → **SLO / Budget** (`1.8% > 0.1%`): The promise is 99.9% of checkouts succeed in a month. Tonight 1.8% are failing, so the month's error budget is burning fast.
2. **SLO / Budget** → **Alertmanager** (`FIRING (for 5m)`): Prometheus fires after 5m to filter transient blips.
3. **Alertmanager** → **On-Call** (`page + runbook`): Alertmanager groups duplicates and pages on-call with a runbook link.

## Small example

```yaml
# Prometheus alert rule (symptom-based)
- alert: HighErrorRate
  expr: sum(rate(http_server_requests_seconds_count{status=~"5.."}[5m])) / sum(rate(http_server_requests_seconds_count[5m])) > 0.01
  for: 5m
  labels: { severity: page }
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When a customer says **'my UPI payment went through but my order failed'**, this lets on-call engineers trace the exact error in under a minute.

## Common mistakes

- Skipping the basics of **Alerting & SLI / SLO / SLA** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Alerting & SLI / SLO / SLA** locally.
- Copying a snippet from the internet without checking how **Alerting & SLI / SLO / SLA** behaves under real production load.

## Interview corner

<details><summary>What happens when a team exhausts its error budget?</summary>
Feature launches pause and engineering focuses on reliability, testing and reducing operational risk until the budget recovers.
</details>

<details><summary>Explain Alerting & SLI / SLO / SLA in simple words.</summary>
Alert on user-facing symptoms (error budget burn rate), not noisy causes (brief CPU spikes). Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

<details><summary>When would you use Alerting & SLI / SLO / SLA in a real backend project?</summary>
When a customer says 'my UPI payment went through but my order failed', this lets on-call engineers trace the exact error in under a minute. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Alert on user-facing symptoms (error budget burn rate), not noisy causes (brief CPU spikes).
- SLI = measured · SLO = internal goal · SLA = customer contract.
- 99.9% = 43 min/mo · 99.95% = 21 min/mo · 99.99% = 4.3 min/mo.
- alert: HighErrorRate
- Set your internal SLO stricter than your external SLA so you notice and fix degradation before owing customers credits.

## Related topics

- [Prometheus](#lesson=prometheus), pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana), dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator), built-in health and metrics endpoints

<details><summary>Quick comparison table (extra reference)</summary>

| Term | Definition | Example |
|---|---|---|
| **SLI** (Indicator) | The actual measured metric | `% of HTTP requests < 200 ms without 5xx` |
| **SLO** (Objective) | Internal target for the SLI | `99.9% over a rolling 30-day window` |
| **SLA** (Agreement) | External legal contract + penalty | `99.5% or customer gets 10% credit` |
| **Error Budget** | `100% - SLO` allowed downtime | `0.1% of 30 days = 43.2 minutes` |

</details>
