# Data Sources & Architecture

> **Grafana** is a visualization and alerting layer. It doesn't store your metrics or logs — it **queries data sources** (Prometheus, Loki, Tempo, CloudWatch, Elasticsearch, PostgreSQL…) at view time and renders the results.

## Architecture
```
Browser → Grafana server (Go) → data source plugin → Prometheus / Loki / Tempo / SQL / cloud APIs
                ↓
        Grafana DB (SQLite/Postgres/MySQL): users, dashboards JSON, alert rules, settings
```
- Queries run server-side (or browser for some plugins), so credentials stay in Grafana.
- Scale horizontally: multiple Grafana instances sharing one Postgres DB.

## Common data sources
| Data source | Query language | Typical use |
|---|---|---|
| Prometheus / Mimir | PromQL | Metrics |
| Loki | LogQL | Logs |
| Tempo / Jaeger | TraceQL | Traces |
| CloudWatch | Metrics/Logs Insights | AWS services |
| Elasticsearch / OpenSearch | Lucene/DSL | Logs, search |
| PostgreSQL / MySQL | SQL | Business KPIs |
| Pyroscope | — | Continuous profiling |

## Adding Prometheus (UI or file)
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

## The LGTM stack
**L**oki (logs), **G**rafana (UI), **T**empo (traces), **M**imir (metrics) — plus Grafana **Alloy** (collector, successor to Grafana Agent/Promtail) and Pyroscope (profiles). All open source; Grafana Cloud offers it managed.

## Interview questions
<details><summary>Does Grafana store metrics?</summary>No. It stores dashboards, users and alert config; data is queried live from data sources like Prometheus or Loki.</details>
<details><summary>How would you correlate metrics, logs and traces in Grafana?</summary>Use consistent labels (service, namespace) across Prometheus, Loki and Tempo, enable exemplars and derived fields, and configure trace-to-logs/metrics links between data sources.</details>

## Quick recap
Grafana = UI + alerting over many data sources; it queries, never stores telemetry. LGTM + Alloy is the full open-source stack.
