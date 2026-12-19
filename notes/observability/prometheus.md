# Prometheus

> **Level:** Beginner · instrument services, understand Prometheus's pull model and data model, write useful PromQL, and build alerts that page for real problems.

## In one line

instrument services, understand Prometheus's pull model and data model, write useful PromQL, and build alerts that page for real problems.

## Real-life analogy

Prometheus is a vigilant nurse who walks past every patient (server) every 15 seconds, reads their thermometer (`/metrics`), writes it in a chart, and rings the bell if a fever spikes.

## Why it exists

- **Without it:** Without **Prometheus**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** instrument services, understand Prometheus's pull model and data model, write useful PromQL, and build alerts that page for real problems.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Scrape & query**

1. **Service discovery** → **Prometheus** (`targets list`): Prometheus discovers what to scrape (pods with annotations, EC2 tags, static configs).
2. **Prometheus** → **Spring Boot app** (`GET /metrics`): Pull model: every scrape_interval (15 s) Prometheus HTTP-GETs each target.
3. **Spring Boot app** → **Prometheus** (`http_server_requests_seconds_count{uri="/orders"} 1027`): Each pod reports how many orders it has handled so far, for example 1027 since it started at noon.
4. **Prometheus** → **node_exporter** (`GET /metrics`): Exporters translate systems (Linux, MySQL, Redis) into Prometheus metrics.
5. **node_exporter** → **Prometheus** (`node_cpu_seconds_total …`): Counters only go up; Prometheus computes rates at query time.
6. **Batch job** → **Pushgateway** (`push on finish`): Jobs that finish before a scrape push to the Pushgateway, which is then scraped.
7. **Prometheus** → **Pushgateway** (`GET /metrics`): Use it only for batch jobs, not as a general push pipeline.
8. **Prometheus** (`store in TSDB`): Each unique name + label set is a time series.
9. **Grafana** → **Prometheus** (`rate(http_requests_total[5m])`): PromQL query from a dashboard panel.
10. **Prometheus** → **Grafana** (`time series`): Results are drawn as graphs.

**Alerting**

11. **Alert rules** → **Prometheus** (`error ratio > 5% for 5m`): The payment partner starts timing out at 8:05 PM. 7 out of every 100 checkouts fail, above the 5% rule.
12. **Prometheus** (`PENDING`): The condition became true; it must stay true for the 'for' duration to avoid flapping.
13. **Prometheus** (`FIRING`): Five minutes later it's still true.
14. **Prometheus** → **Alertmanager** (`alert`): Prometheus only sends alerts.
15. **Alertmanager** (`dedupe · group · inhibit`): Grouping turns 50 pod alerts into one notification; inhibition hides symptoms when the root cause (node down) is already alerting.
16. **Alertmanager** → **Slack / PagerDuty** (`page on-call`): Routed by labels (team=payments, severity=critical).

## Small example

```xml
<dependency>
  <groupId>io.micrometer</groupId>
  <artifactId>micrometer-registry-prometheus</artifactId>
</dependency>
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### 3. Data model

A **time series** = metric name + set of **labels**, with (timestamp, float value) samples.
```text
http_server_requests_seconds_count{method="GET", uri="/orders", status="200", instance="10.1.0.7:8080", job="orders"}  1027
```
- Every unique label combination is a separate series. **High cardinality** (user_id, request_id, raw URLs) explodes memory: keep label values bounded.
- Scrape adds `job` and `instance` labels.

### 5. Instrumenting Spring Boot

```yaml
management:
  endpoints.web.exposure.include: health,info,prometheus
  metrics.distribution.percentiles-histogram.http.server.requests: true
  metrics.tags.application: orders
```
```java
@Component
class OrderMetrics {
    private final Counter created;
    private final Timer checkout;
    OrderMetrics(MeterRegistry reg) {
        created  = Counter.builder("orders_created_total").tag("channel", "app").register(reg);
        checkout = Timer.builder("checkout_duration").publishPercentileHistogram().register(reg);
    }
    void onCreated() { created.increment(); }
    <T> T timeCheckout(Supplier<T> s) { return checkout.record(s); }
}
```
Metrics appear at `/actuator/prometheus`.

### 6. Scrape configuration

```yaml
# prometheus.yml
global:
  scrape_interval: 15s
  evaluation_interval: 15s
rule_files: [ "alerts.yml" ]
alerting:
  alertmanagers: [ { static_configs: [ { targets: ["alertmanager:9093"] } ] } ]
scrape_configs:
  - job_name: orders
    metrics_path: /actuator/prometheus
    static_configs:
      - targets: ["orders:8080"]
  - job_name: node
    static_configs:
      - targets: ["node-exporter:9100"]
  - job_name: k8s-pods
    kubernetes_sd_configs: [ { role: pod } ]
    relabel_configs:
      - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]
        action: keep
        regex: "true"
```
In Kubernetes the **Prometheus Operator** / kube-prometheus-stack uses `ServiceMonitor` and `PodMonitor` CRDs instead.

### 7. PromQL cheat sheet

```promql
# request rate per second over 5 minutes, per service
sum by (application) (rate(http_server_requests_seconds_count[5m]))

# error ratio (5xx / all)
sum(rate(http_server_requests_seconds_count{status=~"5.."}[5m]))
  /
sum(rate(http_server_requests_seconds_count[5m]))

# p99 latency from a histogram
histogram_quantile(0.99, sum by (le) (rate(http_server_requests_seconds_bucket[5m])))

# CPU usage % per node
100 * (1 - avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])))

# memory available %
node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes * 100

# targets that are down
up == 0

# orders created in the last hour
increase(orders_created_total[1h])

# disk will fill within 4 hours
predict_linear(node_filesystem_avail_bytes[1h], 4 * 3600) < 0

# top 5 pods by memory
topk(5, container_memory_working_set_bytes{namespace="prod"})
```
- Selectors: `=`, `!=`, `=~` (regex), `!~`. Range vectors `[5m]`; `offset 1d` compares with yesterday.
- `rate()` for graphs/alerts (per-second average), `irate()` for very spiky short-term views, `increase()` for totals.
- Always `rate` **before** `sum` (rate handles counter resets per series).
- **Recording rules** precompute expensive queries.

### 8. Alerting

```yaml
# alerts.yml
groups:
  - name: orders
    rules:
      - alert: HighErrorRate
        expr: |
          sum(rate(http_server_requests_seconds_count{application="orders",status=~"5.."}[5m]))
            / sum(rate(http_server_requests_seconds_count{application="orders"}[5m])) > 0.05
        for: 5m
        labels: { severity: critical, team: payments }
        annotations:
          summary: "Orders 5xx > 5% for 5 minutes"
          runbook: "https://wiki.example.com/runbooks/orders-errors"
```
Alert states: **inactive → pending** (condition true, waiting for `for`) **→ firing**.

Alertmanager: **grouping** (one notification for many similar alerts), **inhibition** (suppress symptoms when a root-cause alert fires), **silences** (maintenance), **routing** by labels to Slack, PagerDuty, email, webhooks.

Good alerts are **symptom-based** (users affected: error rate, latency SLO burn), actionable, and have runbooks. Avoid paging on CPU alone.

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **Prometheus** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Prometheus** locally.
- Copying a snippet from the internet without checking how **Prometheus** behaves under real production load.

## Interview corner

<details><summary>Counter vs gauge?</summary>
A counter only increases (requests served) and you query its rate; a gauge goes up and down (memory in use, queue depth).
</details>

<details><summary>Histogram vs summary?</summary>
Histograms expose buckets and are aggregatable across instances (compute quantiles in PromQL). Summaries compute quantiles in the client and can't be meaningfully aggregated.
</details>

<details><summary>Why is high cardinality a problem?</summary>
Each label combination is a new series held in memory and indexed. Unbounded labels (user ids, URLs with ids) can create millions of series and crash Prometheus.
</details>

<details><summary>Pull vs push monitoring?</summary>
Pull: server controls scraping, easy health detection, simple debugging; needs network reachability. Push: works for short-lived jobs and behind firewalls; Prometheus uses Pushgateway or OTLP/remote write for those cases.
</details>

<details><summary>How do you monitor a short-lived batch job?</summary>
Push its final metrics (duration, success timestamp) to the Pushgateway and alert if the last success timestamp is too old.
</details>

## Quick revision

- **What it is:** instrument services, understand Prometheus's pull model and data model, write useful PromQL, and build alerts that page for real problems.
- **Prometheus server:** scrapes targets over HTTP (**pull**), stores samples in a local **TSDB**, evaluates rules, serves PromQL.
- **Exporters:** expose metrics for systems you can't instrument (node_exporter, mysqld_exporter, redis_exporter, blackbox_exporter for probes, kube-state-metrics).
- **Client libraries / Micrometer:** instrument your own code.
- **Service discovery:** Kubernetes, EC2, Consul, file-based, static.

<details><summary>Quick comparison table (extra reference)</summary>

| Pillar | Answers | Tools |
|---|---|---|
| **Metrics** | Is something wrong? How much? Trends | Prometheus, CloudWatch |
| **Logs** | What exactly happened? | Loki, ELK |
| **Traces** | Where in the request path? | Tempo, Jaeger, OpenTelemetry |

</details>
