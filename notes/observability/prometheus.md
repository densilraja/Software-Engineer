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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Service discovery** → **Prometheus** (`targets list`): Prometheus discovers what to scrape (pods with annotations, EC2 tags, static configs).
2. **Prometheus** → **Spring Boot app** (`GET /metrics`): Pull model: every scrape_interval (15 s) Prometheus HTTP-GETs each target.
3. **Spring Boot app** → **Prometheus** (`http_server_requests_seconds_count{uri="/orders"} 1027`): Plain-text exposition format: metric name, labels, value.
4. **Prometheus** → **node_exporter** (`GET /metrics`): Exporters translate systems (Linux, MySQL, Redis) into Prometheus metrics.
5. **node_exporter** → **Prometheus** (`node_cpu_seconds_total …`): Counters only go up; Prometheus computes rates at query time.
6. **Batch job** → **Pushgateway** (`push on finish`): Jobs that finish before a scrape push to the Pushgateway, which is then scraped.

## Small example

```xml
<dependency>
  <groupId>io.micrometer</groupId>
  <artifactId>micrometer-registry-prometheus</artifactId>
</dependency>
```

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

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
