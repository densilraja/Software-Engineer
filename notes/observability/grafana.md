# Grafana

> **Goal:** build dashboards that answer real questions quickly, connect metrics, logs and traces, and set up alerting, all managed as code.

## 1. What Grafana is
- An open-source **visualisation and alerting** platform. It stores **no metrics itself**; it queries **data sources**: Prometheus, Loki, Tempo, Elasticsearch, CloudWatch, MySQL/Postgres, InfluxDB and many more.
- The **LGTM stack**: **L**oki (logs), **G**rafana (UI), **T**empo (traces), **M**imir (scalable Prometheus-compatible metrics). Plus Pyroscope (profiles) and Grafana Alloy (collector, OpenTelemetry-native).

## 2. Building blocks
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

## 3. A good service dashboard (RED + USE)
Top row: **stat panels** for current RPS, error %, p99 latency, availability vs SLO.
Then time series:
```promql
# Rate
sum by (uri) (rate(http_server_requests_seconds_count{application="$service", env="$env"}[$__rate_interval]))
# Errors %
100 * sum(rate(http_server_requests_seconds_count{application="$service", status=~"5.."}[$__rate_interval]))
    / sum(rate(http_server_requests_seconds_count{application="$service"}[$__rate_interval]))
# Duration p50 / p95 / p99
histogram_quantile(0.99, sum by (le) (rate(http_server_requests_seconds_bucket{application="$service"}[$__rate_interval])))
```
Then resources: CPU, memory/heap, GC pauses, DB connection pool usage, Kafka consumer lag.

Design tips:
- Answer one question per panel; put the most important signals top-left.
- Consistent units (seconds, %, req/s) and thresholds (green/amber/red).
- Use `$__rate_interval` instead of hard-coded `[5m]` so it adapts to the scrape interval and zoom.
- Template variables with `label_values(up, job)` queries; repeat panels/rows per variable value.
- Link panels to drill-down dashboards and runbooks.
- Annotate deployments (from CI via the Grafana API) to correlate releases with regressions.

## 4. Logs with Loki
- Indexes only **labels** (`app`, `namespace`, `level`), stores log lines compressed in chunks: cheap compared with full-text indexes.
- Agents: Grafana Alloy / Promtail / Fluent Bit ship logs from pods or files.
- **LogQL:**
```logql
{app="orders", env="prod"} |= "timeout"                      # filter lines
{app="orders"} | json | level="error" | line_format "{{.msg}}" # parse JSON logs
sum by (level) (count_over_time({app="orders"} | json [5m]))   # logs → metrics
```
- Keep label cardinality low (no user ids as labels; filter them in the query instead).

## 5. Traces with Tempo
- Applications send spans via **OpenTelemetry** (Java agent auto-instruments Spring, JDBC, HTTP clients, Kafka).
- Search traces by service, duration or attributes (TraceQL): `{ resource.service.name = "orders" && duration > 1s }`.
- **Correlations:** put `traceId` in every log line; configure *derived fields* in Loki to link to Tempo, and **exemplars** on Prometheus histograms to jump from a latency spike straight to an example trace.

## 6. Alerting
- **Grafana-managed alert rules** can query any data source (Prometheus, Loki, CloudWatch…). Alternatively keep Prometheus rules + Alertmanager and view them in Grafana.
- Pieces: **alert rule** (query + condition + pending period) → **labels** → **notification policies** (route by labels, grouping, timing) → **contact points** (Slack, email, PagerDuty, Teams, webhook) → **mute timings** / silences.
- Include a summary, dashboard link and runbook in annotations.
- Alert on **SLOs** (error budget burn rate) rather than every metric wiggle.

## 7. Dashboards as code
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

## 8. Running it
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

## 9. Real-world workflow (matches the animation)
An engineer opens the *Orders API* dashboard with `$env=prod` → the p99 panel (PromQL to Prometheus) shows a spike → Explore in split view → Loki query for `timeout` in the same time range → the log line carries a `traceId` → open the trace in Tempo → a 2.1 s database span is the culprit. Separately, a Grafana alert rule evaluates every minute, fires when the error rate passes 5% and routes through a notification policy to the on-call Slack channel with a link back to the panel.

## 10. Interview questions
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

## Resources
- grafana.com/docs, play.grafana.org (live demo), grafana.com/dashboards
