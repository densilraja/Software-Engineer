# Recording Rules & Scaling

> Expensive queries used by many dashboards and alerts can be **precomputed** with **recording rules** into new series. When one Prometheus isn't enough, scale with **sharding, federation and remote write** to systems like **Thanos** or **Mimir**.

## Recording rules
```yaml
groups:
  - name: http.recording
    interval: 30s
    rules:
      - record: service:http_requests:rate5m
        expr: sum by (service) (rate(http_server_requests_seconds_count[5m]))
      - record: service:http_errors:ratio_rate5m
        expr: |
          sum by (service) (rate(http_server_requests_seconds_count{status=~"5.."}[5m]))
            / service:http_requests:rate5m
      - record: service:latency_seconds:p99_5m
        expr: histogram_quantile(0.99, sum by (le, service) (rate(http_server_requests_seconds_bucket[5m])))
```
Naming convention: `level:metric:operations`. Dashboards load instantly; alerts use the cheap series.

## Scaling limits of one Prometheus
Roughly millions of active series per server depending on RAM; local disk only; no global view across clusters; HA = two identical servers (duplicate data).

## Options
| Approach | How |
|---|---|
| **Functional sharding** | One Prometheus per team/cluster |
| **hashmod sharding** | Split targets of one job across servers |
| **Federation** | A global Prometheus scrapes aggregated series (`/federate`) from others |
| **Remote write** | Stream samples to a scalable backend |
| **Thanos** | Sidecar uploads blocks to S3; Query gives global view + dedup of HA pairs; long retention |
| **Grafana Mimir / Cortex** | Horizontally scalable, multi-tenant remote-write storage |
| **Managed** | Amazon Managed Service for Prometheus, Grafana Cloud |

```yaml
remote_write:
  - url: https://mimir.example.com/api/v1/push
    queue_config: { max_samples_per_send: 5000 }
```

## Reducing load
Drop unused metrics with `metric_relabel_configs`, lower cardinality, longer scrape intervals for slow-changing data, recording rules for heavy dashboards.

## Interview questions
<details><summary>Why use recording rules?</summary>To precompute expensive or frequently used expressions, making dashboards and alerts fast and consistent, and to produce lower-cardinality aggregated series for federation.</details>
<details><summary>How do you get long-term storage and a global view?</summary>Thanos (sidecar to object storage + querier) or remote write to Mimir/Cortex/managed Prometheus.</details>

## Quick recap
Recording rules precompute; shard, federate or remote-write to Thanos/Mimir for scale, HA and long retention.
