# Recording Rules & Scaling

> **Level:** Advanced · Expensive queries used by many dashboards and alerts can be precomputed with recording rules into new series.

## In one line

Expensive queries used by many dashboards and alerts can be precomputed with recording rules into new series.

## Real-life analogy

Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.

## Why it exists

- **Without it:** Without **Recording Rules & Scaling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Expensive queries used by many dashboards and alerts can be precomputed with recording rules into new series.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Recording rule**

1. **Raw series** → **Recording rule** (`heavy query`): Sum(rate(...)) by service over thousands of series.
2. **Recording rule** → **service:http_errors:ratio_rate5m** (`store result as new series`): Computed once per interval, named level:metric:operation.
3. **Dashboards & alerts** → **service:http_errors:ratio_rate5m** (`query the cheap series`): Dashboards load instantly; alerts stay consistent.

**Scale out**

4. **Prometheus A** → **Thanos / Mimir** (`remote_write / sidecar upload`): Each cluster's Prometheus ships data to long-term storage.
5. **Prometheus B** → **Thanos / Mimir** (`remote_write`): Remote_write
6. **Dashboards & alerts** → **Thanos / Mimir** (`global query, 1 year retention`): One view across clusters, deduplicated HA pairs.

## Small example

```yaml
remote_write:
  - url: https://mimir.example.com/api/v1/push
    queue_config: { max_samples_per_send: 5000 }
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Recording rules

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

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **Recording Rules & Scaling** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Recording Rules & Scaling** locally.
- Copying a snippet from the internet without checking how **Recording Rules & Scaling** behaves under real production load.

## Interview corner

<details><summary>Why use recording rules?</summary>
To precompute expensive or frequently used expressions, making dashboards and alerts fast and consistent, and to produce lower-cardinality aggregated series for federation.
</details>

<details><summary>How do you get long-term storage and a global view?</summary>
Thanos (sidecar to object storage + querier) or remote write to Mimir/Cortex/managed Prometheus.
</details>

<details><summary>Explain Recording Rules & Scaling in simple words.</summary>
Expensive queries used by many dashboards and alerts can be precomputed with recording rules into new series. Think of it like this: Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.
</details>

## Quick revision

- **What it is:** Expensive queries used by many dashboards and alerts can be precomputed with recording rules into new series.
- **Watch out:** Skipping the basics of Recording Rules & Scaling and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `heavy query` and finishes at `global query, 1 year retention`.
- **Remember the analogy:** Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.
- Practice **Recording Rules & Scaling** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Approach | How |
|---|---|
| **Functional sharding** | One Prometheus per team/cluster |
| **hashmod sharding** | Split targets of one job across servers |
| **Federation** | A global Prometheus scrapes aggregated series (`/federate`) from others |
| **Remote write** | Stream samples to a scalable backend |
| **Thanos** | Sidecar uploads blocks to S3; Query gives global view + dedup of HA pairs; long retention |
| **Grafana Mimir / Cortex** | Horizontally scalable, multi-tenant remote-write storage |
| **Managed** | Amazon Managed Service for Prometheus, Grafana Cloud |

</details>
