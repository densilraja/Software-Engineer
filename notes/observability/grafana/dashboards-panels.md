# Dashboards & Panels

> A **dashboard** is a grid of **panels**; each panel runs one or more **queries** against a data source and renders them as a time series, stat, gauge, table, heatmap, logs, or trace view. Good dashboards answer a specific question quickly.

## Panel types
| Panel | Best for |
|---|---|
| Time series | Trends: RPS, latency, CPU |
| Stat / Gauge | Single current value vs threshold (error rate, SLO) |
| Bar gauge | Compare items (top endpoints) |
| Table | Details per pod/endpoint, with links |
| Heatmap | Latency distribution from histogram buckets |
| Logs / Traces | Loki lines, Tempo spans |
| State timeline | Up/down, deploy events |

## Building a panel
1. Query: `sum by (uri) (rate(http_server_requests_seconds_count{application="$service"}[$__rate_interval]))`
2. Legend: `{{uri}}`
3. Unit: `req/s`, `s`, `bytes`, `percent (0.0-1.0)`.
4. Thresholds: green < 1%, orange < 5%, red ≥ 5%.
5. Transformations: join, rename, calculate fields, filter.
6. Links/data links: click a series → logs or another dashboard with the same time range.

`$__rate_interval` picks a safe range for `rate()` given the scrape interval and zoom.

## Dashboard design
- **Top row**: the four golden signals / RED (rate, errors, duration) as stat panels.
- Below: detail time series, then breakdowns (per endpoint, per pod), then resources (USE: CPU, memory, GC, DB pool).
- One dashboard per service with the same layout; overview dashboard links to them.
- **Annotations** mark deploys/incidents on graphs.
- Keep it fast: recording rules for heavy queries, reasonable default time range (last 6h).
- Avoid "wall of graphs" nobody reads.

## Example service dashboard rows
1. RPS · Error % · p95 latency · Saturation
2. Latency heatmap · Requests by status
3. Top slow endpoints table
4. JVM heap · GC pauses · Hikari pending · Pod restarts

## Interview questions
<details><summary>What would you put on a service dashboard?</summary>RED metrics at the top (requests/s, error ratio, p95/p99 latency), then breakdowns by endpoint/status, then resource saturation (CPU, memory, GC, connection pools), with deploy annotations.</details>

## Quick recap
Panels = query + visualization + unit + thresholds. Lead with RED/golden signals, drill down below, annotate deploys.
