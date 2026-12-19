# Metric Types & Labels

> **Level:** Beginner · Prometheus has four metric types.

## In one line

Prometheus has four metric types.

## Real-life analogy

Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.

## Why it exists

- **Without it:** Without **Metric Types & Labels**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Prometheus has four metric types.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Types**

1. **orders service** → **Counter** (`inc() per request`): Every placed order adds 1 to the counter. Ravi's order is number 48213 today.
2. **Counter** → **PromQL** (`rate(x[5m])`): Always query counters with rate()/increase().
3. **orders service** → **Gauge** (`set(17)`): A gauge holds a current value that goes up and down, like the number of riders online right now.
4. **Gauge** → **PromQL** (`raw value`): Raw value
5. **orders service** → **Histogram** (`observe(0.18s)`): Increments every bucket with le ≥ 0.18, plus _sum and _count.
6. **Histogram** → **PromQL** (`histogram_quantile(0.99, …)`): Buckets aggregate across pods, unlike summaries.

**Cardinality**

7. **orders service** → **user_id label** (`label user_id=…`): Each unique label value creates a new time series.
8. **user_id label** (`memory explodes`): Keep labels bounded: method, status, route template.

## Small example

```text
http_server_requests_seconds_bucket{le="0.1"}  800
http_server_requests_seconds_bucket{le="0.25"} 950
http_server_requests_seconds_bucket{le="0.5"}  990
http_server_requests_seconds_bucket{le="+Inf"} 1000
http_server_requests_seconds_sum   142.7
http_server_requests_seconds_count 1000
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Metric Types & Labels.

## Hands-on: more code and commands

### Labels & cardinality

```
http_requests_total{service="orders", method="GET", route="/api/orders/{id}", status="200"}
```
Series count = product of label values. ✅ Bounded labels: method, status class, route template, region.
❌ **Never** use user IDs, order IDs, emails, full URLs, timestamps as labels → millions of series → Prometheus runs out of memory.

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **Metric Types & Labels** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Metric Types & Labels** locally.
- Copying a snippet from the internet without checking how **Metric Types & Labels** behaves under real production load.

## Interview corner

<details><summary>Counter vs gauge?</summary>
A counter only increases (resets on restart) and is analysed with rate/increase; a gauge is a current value that can go up or down.
</details>

<details><summary>Histogram vs summary?</summary>
Histograms expose buckets, so quantiles are computed at query time and can be aggregated across instances; summaries compute quantiles in the client and can't be meaningfully aggregated.
</details>

<details><summary>What is high cardinality and why is it bad?</summary>
Labels with many unique values create huge numbers of time series, increasing memory, storage and query cost: often crashing Prometheus.
</details>

## Quick revision

- **What it is:** Prometheus has four metric types.
- `snake_case`, unit suffix in base units: `_seconds`, `_bytes`, `_total` for counters.
- `orders_payment_failures_total`, not `paymentFailuresCount`.
- **Watch out:** Skipping the basics of Metric Types & Labels and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `inc() per request` and finishes at `memory explodes`.

<details><summary>Quick comparison table (extra reference)</summary>

| Type | Example | Query it with |
|---|---|---|
| **Counter** | `http_requests_total`, `orders_created_total` | `rate()` / `increase()` - never the raw value |
| **Gauge** | `jvm_memory_used_bytes`, `queue_size`, `temperature` | raw value, `avg_over_time()` |
| **Histogram** | `http_server_requests_seconds_bucket{le="0.5"}` + `_sum` + `_count` | `histogram_quantile()` |
| **Summary** | `rpc_duration_seconds{quantile="0.99"}` | read quantile directly (can't aggregate across instances) |

</details>
