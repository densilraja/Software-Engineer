# Dashboards & Panels

> **Level:** Beginner · A dashboard is a grid of panels; each panel runs one or more queries against a data source and renders them as a time series, stat, gauge, table, heatmap, logs, or trace view.

## In one line

A dashboard is a grid of panels; each panel runs one or more queries against a data source and renders them as a time series, stat, gauge, table, heatmap, logs, or trace view.

## Real-life analogy

Think of Grafana like the live scoreboard at a cricket stadium: pulling live numbers from the scorers and showing them clearly on one screen.

## Why it exists

- **Without it:** Without **Dashboards & Panels**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A dashboard is a grid of panels; each panel runs one or more queries against a data source and renders them as a time series, stat, gauge, table, heatmap, logs, or trace view.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Query** → **RPS panel** (`rate per uri`): A panel runs one or more queries.
2. **Transform** → **Error % stat** (`5xx / total`): Transformations or PromQL compute derived values.
3. **Unit & thresholds** → **Error % stat** (`percent, thresholds`): Units and thresholds make the number readable at a glance.
4. **Query** → **Latency heatmap** (`histogram buckets`): Heatmaps show the full latency distribution.
5. **Error % stat** → **Logs dashboard** (`click → logs, same time range`): Data links let you drill down from a red number to the cause.

## Small example

```bash
# Quick check command for Dashboards & Panels
echo "Testing Dashboards & Panels" # runs cleanly in your shell
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

Every **on-call engineer's war room** keeps Grafana open to watch live checkout health, latency, and error budgets.

## Common mistakes

- Avoid "wall of graphs" nobody reads.
- Skipping the basics of **Dashboards & Panels** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Dashboards & Panels** locally.

## Interview corner

<details><summary>What would you put on a service dashboard?</summary>
RED metrics at the top (requests/s, error ratio, p95/p99 latency), then breakdowns by endpoint/status, then resource saturation (CPU, memory, GC, connection pools), with deploy annotations.
</details>

<details><summary>Explain Dashboards & Panels in simple words.</summary>
A dashboard is a grid of panels; each panel runs one or more queries against a data source and renders them as a time series, stat, gauge, table, heatmap, logs, or trace view.
</details>

<details><summary>When would you use Dashboards & Panels in a real backend project?</summary>
Every on-call engineer's war room keeps Grafana open to watch live checkout health, latency, and error budgets. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** A dashboard is a grid of panels; each panel runs one or more queries against a data source and renders them as a time series, stat, gauge, table, heatmap, logs, or trace view.
- **Top row**: the four golden signals / RED (rate, errors, duration) as stat panels.
- Below: detail time series, then breakdowns (per endpoint, per pod), then resources (USE: CPU, memory, GC, DB pool).
- One dashboard per service with the same layout; overview dashboard links to them.
- **Annotations** mark deploys/incidents on graphs.

<details><summary>Quick comparison table (extra reference)</summary>

| Panel | Best for |
|---|---|
| Time series | Trends: RPS, latency, CPU |
| Stat / Gauge | Single current value vs threshold (error rate, SLO) |
| Bar gauge | Compare items (top endpoints) |
| Table | Details per pod/endpoint, with links |
| Heatmap | Latency distribution from histogram buckets |
| Logs / Traces | Loki lines, Tempo spans |
| State timeline | Up/down, deploy events |

</details>
