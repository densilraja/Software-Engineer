# Data Sources & Architecture

> **Level:** Beginner · Grafana is a visualization and alerting layer.

## In one line

Grafana is a visualization and alerting layer.

## Real-life analogy

Think of Grafana like the live scoreboard at a cricket stadium: pulling live numbers from the scorers and showing them clearly on one screen.

## Why it exists

- **Without it:** Without **Data Sources & Architecture**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Grafana is a visualization and alerting layer.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Browser** → **Grafana server** (`GET /d/orders`): GET /d/orders
2. **Grafana server** → **Grafana DB** (`load dashboard JSON`): Grafana's own DB holds dashboard definitions, not data.
3. **Grafana server** → **Prometheus/Mimir** (`PromQL for metric panels`): Each panel's query goes to its data source (server-side, credentials stay in Grafana).
4. **Grafana server** → **Loki** (`LogQL for logs panel`): LogQL for logs panel
5. **Grafana server** → **CloudWatch** (`ALB metrics`): Mixed sources on one dashboard.
6. **Grafana server** → **Browser** (`rendered panels`): Data is fetched live every refresh.

## Small example

```yaml
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    url: http://prometheus-operated:9090
    access: proxy
    isDefault: true
    jsonData: { timeInterval: 15s }
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Architecture

```
Browser → Grafana server (Go) → data source plugin → Prometheus / Loki / Tempo / SQL / cloud APIs
                ↓
        Grafana DB (SQLite/Postgres/MySQL): users, dashboards JSON, alert rules, settings
```
- Queries run server-side (or browser for some plugins), so credentials stay in Grafana.
- Scale horizontally: multiple Grafana instances sharing one Postgres DB.

## Real project use

Every **on-call engineer's war room** keeps Grafana open to watch live checkout health, latency, and error budgets.

## Common mistakes

- Skipping the basics of **Data Sources & Architecture** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Data Sources & Architecture** locally.
- Copying a snippet from the internet without checking how **Data Sources & Architecture** behaves under real production load.

## Interview corner

<details><summary>Does Grafana store metrics?</summary>
No. It stores dashboards, users and alert config; data is queried live from data sources like Prometheus or Loki.
</details>

<details><summary>How would you correlate metrics, logs and traces in Grafana?</summary>
Use consistent labels (service, namespace) across Prometheus, Loki and Tempo, enable exemplars and derived fields, and configure trace-to-logs/metrics links between data sources.
</details>

<details><summary>Explain Data Sources & Architecture in simple words.</summary>
Grafana is a visualization and alerting layer. Think of it like this: Think of Grafana like the live scoreboard at a cricket stadium: pulling live numbers from the scorers and showing them clearly on one screen.
</details>

## Quick revision

- **What it is:** Grafana is a visualization and alerting layer.
- Queries run server-side (or browser for some plugins), so credentials stay in Grafana.
- Scale horizontally: multiple Grafana instances sharing one Postgres DB.
- **Watch out:** Skipping the basics of Data Sources & Architecture and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `GET /d/orders` and finishes at `rendered panels`.

<details><summary>Quick comparison table (extra reference)</summary>

| Data source | Query language | Typical use |
|---|---|---|
| Prometheus / Mimir | PromQL | Metrics |
| Loki | LogQL | Logs |
| Tempo / Jaeger | TraceQL | Traces |
| CloudWatch | Metrics/Logs Insights | AWS services |
| Elasticsearch / OpenSearch | Lucene/DSL | Logs, search |
| PostgreSQL / MySQL | SQL | Business KPIs |
| Pyroscope | - | Continuous profiling |

</details>
