# Grafana

> **Level:** Beginner · build dashboards that answer real questions quickly, connect metrics, logs and traces, and set up alerting, all managed as code.

## In one line

build dashboards that answer real questions quickly, connect metrics, logs and traces, and set up alerting, all managed as code.

## Real-life analogy

Grafana is the TV screen on the hospital wall. It doesn't store the readings itself: it pulls charts from Prometheus, logs from Loki, and traces from Tempo into one clear view.

## Why it exists

- **Without it:** Without **Grafana**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** build dashboards that answer real questions quickly, connect metrics, logs and traces, and set up alerting, all managed as code.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Alerting**

1. **Grafana Alerting** → **Prometheus** (`eval every 1m`): Grafana-managed alert rules query any data source on a schedule.
2. **Prometheus** → **Grafana Alerting** (`error rate 7%`): Threshold crossed for the pending period.
3. **Grafana Alerting** → **Slack / Email** (`notification policy → #payments-oncall`): Notification policies route by labels to contact points, with grouping and mute timings.
4. **Slack / Email** → **Grafana** (`link to panel`): The alert links straight to the dashboard panel with the right time range.

**Debug a latency spike**

5. **Engineer** → **Grafana** (`open 'Orders API' dashboard`): Dashboards are JSON, so keep them in git (provisioning or Terraform).
6. **Variables** → **Grafana** (`$env=prod $service=orders`): Template variables let one dashboard serve every service and environment.
7. **Grafana** → **Prometheus** (`histogram_quantile(0.99, …)`): Each panel sends its query to a data source.
8. **Prometheus** → **Grafana** (`p99 = 2.4 s ⚠`): The p99 latency panel shows a spike at 14:05 (RED method: Rate, Errors, Duration).
9. **Engineer** → **Grafana** (`Explore → split view`): Jump from the metric to logs for the same time range and labels.
10. **Grafana** → **Loki** (`{app="orders"} |= "timeout"`): LogQL: Loki indexes only labels, not full text, which keeps it cheap.
11. **Loki** → **Grafana** (`traceId=9f2c…`): A log line carries a trace id.
12. **Grafana** → **Tempo** (`trace 9f2c`): Click through to the distributed trace.
13. **Tempo** → **Grafana** (`db span 2.1 s`): The trace shows a slow database call.

## Small example

```promql
# Rate
sum by (uri) (rate(http_server_requests_seconds_count{application="$service", env="$env"}[$__rate_interval]))
# Errors %
100 * sum(rate(http_server_requests_seconds_count{application="$service", status=~"5.."}[$__rate_interval]))
    / sum(rate(http_server_requests_seconds_count{application="$service"}[$__rate_interval]))
# Duration p50 / p95 / p99
histogram_quantile(0.99, sum by (le) (rate(http_server_requests_seconds_bucket{application="$service"}[$__rate_interval])))
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Grafana.

## Hands-on: more code and commands

### 4. Logs with Loki

- Indexes only **labels** (`app`, `namespace`, `level`), stores log lines compressed in chunks: cheap compared with full-text indexes.
- Agents: Grafana Alloy / Promtail / Fluent Bit ship logs from pods or files.
- **LogQL:**
```logql
{app="orders", env="prod"} |= "timeout"                      # filter lines
{app="orders"} | json | level="error" | line_format "{{.msg}}" # parse JSON logs
sum by (level) (count_over_time({app="orders"} | json [5m]))   # logs → metrics
```
- Keep label cardinality low (no user ids as labels; filter them in the query instead).

### 7. Dashboards as code

- Export dashboard JSON and keep it in git.
- **Provisioning:** YAML files that load data sources and dashboards on startup.
```yaml
# provisioning/datasources/prometheus.yml
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    url: http://prometheus:9090
    isDefault: true
  - name: Loki
    type: loki
    url: http://loki:3100
```
- Or manage with **Terraform** (`grafana` provider), **Grafonnet** (Jsonnet), or the Grafana Operator in Kubernetes.
- Import community dashboards from grafana.com/dashboards (e.g. Node Exporter Full, JVM Micrometer, Spring Boot).

### 8. Running it

```yaml
# docker-compose excerpt
grafana:
  image: grafana/grafana:latest
  ports: ["3000:3000"]
  volumes:
    - ./provisioning:/etc/grafana/provisioning
    - grafana-data:/var/lib/grafana
  environment:
    GF_SECURITY_ADMIN_PASSWORD__FILE: /run/secrets/grafana_admin
```
In Kubernetes, **kube-prometheus-stack** (Helm) installs Prometheus Operator, Alertmanager, Grafana, node-exporter, kube-state-metrics and ready-made dashboards. Grafana Cloud is the hosted option.

## Real project use

Every **on-call engineer's war room** keeps Grafana open to watch live checkout health, latency, and error budgets.

## Common mistakes

- Use `$__rate_interval` instead of hard-coded `[5m]` so it adapts to the scrape interval and zoom.
- Keep label cardinality low (no user ids as labels; filter them in the query instead).
- Skipping the basics of **Grafana** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Grafana vs Prometheus?</summary>
Prometheus collects and stores metrics and evaluates rules. Grafana visualises and alerts on data from Prometheus and many other sources; it stores dashboards, not metrics.
</details>

<details><summary>How do you avoid dashboard sprawl?</summary>
Standard templated dashboards per service type using variables, dashboards as code in git, folders with ownership, and deleting unused ones.
</details>

<details><summary>How do you correlate metrics, logs and traces?</summary>
Shared labels (service, env, pod), trace ids in logs with derived fields, exemplars on histograms, and Explore's split view with synced time ranges.
</details>

<details><summary>Why is Loki cheaper than Elasticsearch for logs?</summary>
It indexes only a small set of labels and stores compressed chunks in object storage, scanning lines at query time, instead of building a full-text index on every word.
</details>

<details><summary>What makes a good alert?</summary>
It reflects user impact, is actionable, has a clear owner and runbook, and fires rarely enough that people trust it.
</details>

## Quick revision

- **What it is:** build dashboards that answer real questions quickly, connect metrics, logs and traces, and set up alerting, all managed as code.
- An open-source **visualisation and alerting** platform. It stores **no metrics itself**; it queries **data sources**: Prometheus, Loki, Tempo, Elasticsearch, CloudWatch, MySQL/Postgres, InfluxDB and many more.
- The **LGTM stack**: **L**oki (logs), **G**rafana (UI), **T**empo (traces), **M**imir (scalable Prometheus-compatible metrics). Plus Pyroscope (profiles) and Grafana Alloy (collector, OpenTelemetry-native).
- Answer one question per panel; put the most important signals top-left.
- Consistent units (seconds, %, req/s) and thresholds (green/amber/red).

<details><summary>Quick comparison table (extra reference)</summary>

| Concept | Meaning |
|---|---|
| Data source | Connection to a backend (URL, auth) |
| Dashboard | A JSON document of panels, rows, variables, time range |
| Panel | One visualisation with one or more queries |
| Visualisations | Time series, stat, gauge, bar chart, table, heatmap, logs, traces, node graph, state timeline |
| Variables | Dropdowns (`$env`, `$service`, `$instance`) that parametrise queries |
| Transformations | Join, filter, calculate fields client-side |
| Annotations | Mark deploys/incidents on graphs |
| Explore | Ad-hoc querying and metrics ↔ logs ↔ traces correlation |
| Folders, teams, RBAC | Organisation and permissions |

</details>
