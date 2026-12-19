# Architecture & Pull Model

> **Level:** Beginner · Prometheus scrapes (pulls) metrics over HTTP from targets' /metrics endpoints at a fixed interval, stores them as time series in its local TSDB, evaluates rules, and sends…

## In one line

Prometheus scrapes (pulls) metrics over HTTP from targets' /metrics endpoints at a fixed interval, stores them as time series in its local TSDB, evaluates rules, and sends…

## Real-life analogy

Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.

## Why it exists

- **Without it:** Without **Architecture & Pull Model**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Prometheus scrapes (pulls) metrics over HTTP from targets' /metrics endpoints at a fixed interval, stores them as time series in its local TSDB, evaluates rules, and sends…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Scrape cycle**

1. **Service discovery** → **Prometheus** (`current targets`): Prometheus watches the platform for targets.
2. **Prometheus** → **orders pod** (`GET /actuator/prometheus`): It pulls metrics over HTTP.
3. **Prometheus** → **node_exporter** (`GET /metrics`): Same for exporters.
4. **Prometheus** → **TSDB** (`append samples`): Each series gets a new (timestamp, value) sample; up=1 recorded.
5. **Grafana** → **Prometheus** (`PromQL query`): Dashboards query the HTTP API.

**Alert**

6. **orders pod** (`pod crashes`): Pod crashes
7. **Prometheus** → **orders pod** (`scrape fails → up=0`): Pull model: Prometheus itself notices the target is down.
8. **Prometheus** → **Alertmanager** (`alert TargetDown firing`): Rule condition held for the 'for' duration.
9. **Alertmanager** → **On-call** (`grouped notification`): Alertmanager routes it to the owning team.

## Small example

```yaml
# Minimal example: Architecture & Pull Model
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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Exposition format

```
# HELP http_server_requests_seconds_count Number of requests
# TYPE http_server_requests_seconds_count counter
http_server_requests_seconds_count{method="GET",uri="/api/orders",status="200"} 10432
jvm_memory_used_bytes{area="heap"} 2.31e+08
```
A **time series** = metric name + unique label set. Each scrape adds a (timestamp, value) sample.

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **Architecture & Pull Model** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Architecture & Pull Model** locally.
- Copying a snippet from the internet without checking how **Architecture & Pull Model** behaves under real production load.

## Interview corner

<details><summary>Why does Prometheus pull instead of push?</summary>
Pull gives central control of scrape rate, built-in health (up metric), simple HA by running duplicates, and decoupled targets. Push is supported via Pushgateway or remote write for special cases.
</details>

<details><summary>What is a time series in Prometheus?</summary>
A stream of timestamped values identified by a metric name and a unique set of label key-value pairs.
</details>

<details><summary>Explain Architecture & Pull Model in simple words.</summary>
Prometheus scrapes (pulls) metrics over HTTP from targets' /metrics endpoints at a fixed interval, stores them as time series in its local TSDB, evaluates rules, and sends… Think of it like this: Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.
</details>

## Quick revision

- **What it is:** Prometheus scrapes (pulls) metrics over HTTP from targets' /metrics endpoints at a fixed interval, stores them as time series in its local TSDB, evaluates rules, and sends…
- Prometheus controls the load and knows when a target is **down** (`up == 0`).
- Easy to run a second Prometheus for HA or debugging: just scrape the same targets.
- Targets need no knowledge of the monitoring system.
- **Watch out:** Skipping the basics of Architecture & Pull Model and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Component | Role |
|---|---|
| **Prometheus server** | Discovery, scraping, TSDB storage, rule evaluation, HTTP API |
| **Targets / exporters** | Expose `/metrics` in text format |
| **Service discovery** | Kubernetes, EC2, Consul, file-based |
| **Alertmanager** | Dedupe, group, route, silence alerts → Slack/PagerDuty/email |
| **Pushgateway** | For short-lived batch jobs that can't be scraped |
| **Grafana** | Dashboards on top of PromQL |

</details>
