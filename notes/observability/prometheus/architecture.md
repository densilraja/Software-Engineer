# Architecture & Pull Model

> Prometheus **scrapes** (pulls) metrics over HTTP from targets' `/metrics` endpoints at a fixed interval, stores them as **time series** in its local **TSDB**, evaluates **rules**, and sends alerts to **Alertmanager**. Grafana queries it with **PromQL**.

## Components
| Component | Role |
|---|---|
| **Prometheus server** | Discovery, scraping, TSDB storage, rule evaluation, HTTP API |
| **Targets / exporters** | Expose `/metrics` in text format |
| **Service discovery** | Kubernetes, EC2, Consul, file-based |
| **Alertmanager** | Dedupe, group, route, silence alerts → Slack/PagerDuty/email |
| **Pushgateway** | For short-lived batch jobs that can't be scraped |
| **Grafana** | Dashboards on top of PromQL |

## Exposition format
```
# HELP http_server_requests_seconds_count Number of requests
# TYPE http_server_requests_seconds_count counter
http_server_requests_seconds_count{method="GET",uri="/api/orders",status="200"} 10432
jvm_memory_used_bytes{area="heap"} 2.31e+08
```
A **time series** = metric name + unique label set. Each scrape adds a (timestamp, value) sample.

## Config
```yaml
global:
  scrape_interval: 15s
  evaluation_interval: 15s
scrape_configs:
  - job_name: orders
    metrics_path: /actuator/prometheus
    static_configs:
      - targets: ["orders-1:8080", "orders-2:8080"]
rule_files: ["rules/*.yml"]
alerting:
  alertmanagers: [{ static_configs: [{ targets: ["alertmanager:9093"] }] }]
```

## Why pull?
- Prometheus controls the load and knows when a target is **down** (`up == 0`).
- Easy to run a second Prometheus for HA or debugging — just scrape the same targets.
- Targets need no knowledge of the monitoring system.
Downside: needs network reachability to targets; short jobs need the Pushgateway.

## Storage
Local TSDB: 2-hour in-memory head block + WAL, then compacted blocks on disk. Default retention 15 days. For long-term/HA storage: remote write to Thanos, Mimir, Cortex, or Amazon Managed Prometheus.

## Interview questions
<details><summary>Why does Prometheus pull instead of push?</summary>Pull gives central control of scrape rate, built-in health (up metric), simple HA by running duplicates, and decoupled targets. Push is supported via Pushgateway or remote write for special cases.</details>
<details><summary>What is a time series in Prometheus?</summary>A stream of timestamped values identified by a metric name and a unique set of label key-value pairs.</details>

## Quick recap
Discover → scrape /metrics → TSDB → rules → Alertmanager; Grafana queries with PromQL. Pull model with `up` for free.
