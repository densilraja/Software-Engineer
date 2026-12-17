# Prometheus

> **Goal:** instrument services, understand Prometheus's pull model and data model, write useful PromQL, and build alerts that page for real problems.

## 1. Observability basics
| Pillar | Answers | Tools |
|---|---|---|
| **Metrics** | Is something wrong? How much? Trends | Prometheus, CloudWatch |
| **Logs** | What exactly happened? | Loki, ELK |
| **Traces** | Where in the request path? | Tempo, Jaeger, OpenTelemetry |

Useful methods: **RED** for services (Rate, Errors, Duration), **USE** for resources (Utilization, Saturation, Errors), Google's **4 golden signals** (latency, traffic, errors, saturation).

## 2. Architecture
- **Prometheus server:** scrapes targets over HTTP (**pull**), stores samples in a local **TSDB**, evaluates rules, serves PromQL.
- **Exporters:** expose metrics for systems you can't instrument (node_exporter, mysqld_exporter, redis_exporter, blackbox_exporter for probes, kube-state-metrics).
- **Client libraries / Micrometer:** instrument your own code.
- **Service discovery:** Kubernetes, EC2, Consul, file-based, static.
- **Pushgateway:** only for short-lived batch jobs.
- **Alertmanager:** dedupes, groups, routes and silences alerts.
- **Long-term / HA storage:** Thanos, Cortex, Grafana Mimir, VictoriaMetrics (remote_write).

**Why pull?** Prometheus controls the rate, knows immediately when a target is down (`up == 0`), and you can curl `/metrics` to debug.

## 3. Data model
A **time series** = metric name + set of **labels**, with (timestamp, float value) samples.
```text
http_server_requests_seconds_count{method="GET", uri="/orders", status="200", instance="10.1.0.7:8080", job="orders"}  1027
```
- Every unique label combination is a separate series. **High cardinality** (user_id, request_id, raw URLs) explodes memory: keep label values bounded.
- Scrape adds `job` and `instance` labels.

## 4. Metric types
| Type | Behaviour | Example | Query with |
|---|---|---|---|
| **Counter** | Only increases (resets on restart) | `http_requests_total`, `orders_created_total` | `rate()`, `increase()` |
| **Gauge** | Goes up and down | `jvm_memory_used_bytes`, queue size, temperature | direct, `avg_over_time()` |
| **Histogram** | Counts observations in buckets + `_sum` + `_count` | request duration | `histogram_quantile()` |
| **Summary** | Client-side quantiles | latency p99 per instance | can't aggregate across instances |

Prefer **histograms** for latency: they can be aggregated across instances.

## 5. Instrumenting Spring Boot
```xml
<dependency>
  <groupId>io.micrometer</groupId>
  <artifactId>micrometer-registry-prometheus</artifactId>
</dependency>
```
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

## 6. Scrape configuration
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

## 7. PromQL cheat sheet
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

## 8. Alerting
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

## 9. Real-world workflow (matches the animation)
Service discovery lists targets → every 15 s Prometheus scrapes `/actuator/prometheus` and node_exporter → samples stored in the TSDB → Grafana panels run PromQL against it → alert rules evaluated every interval → a condition stays true past `for: 5m` → FIRING → Alertmanager groups and routes it → on-call is paged in Slack/PagerDuty.

## 10. Interview questions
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

## Resources
- prometheus.io/docs, *Prometheus: Up & Running*, promlabs.com PromQL cheat sheet, sre.google books (SLOs)
