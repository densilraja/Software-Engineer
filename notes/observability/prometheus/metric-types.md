# Metric Types & Labels

> Prometheus has four metric types. **Counter** only goes up, **gauge** goes up and down, **histogram** counts observations into buckets, **summary** computes quantiles client-side. **Labels** add dimensions — but every unique label combination is a new time series.

## Types
| Type | Example | Query it with |
|---|---|---|
| **Counter** | `http_requests_total`, `orders_created_total` | `rate()` / `increase()` — never the raw value |
| **Gauge** | `jvm_memory_used_bytes`, `queue_size`, `temperature` | raw value, `avg_over_time()` |
| **Histogram** | `http_server_requests_seconds_bucket{le="0.5"}` + `_sum` + `_count` | `histogram_quantile()` |
| **Summary** | `rpc_duration_seconds{quantile="0.99"}` | read quantile directly (can't aggregate across instances) |

Counters reset to 0 on restart — `rate()` handles resets automatically.

## Histogram detail
```
http_server_requests_seconds_bucket{le="0.1"}  800
http_server_requests_seconds_bucket{le="0.25"} 950
http_server_requests_seconds_bucket{le="0.5"}  990
http_server_requests_seconds_bucket{le="+Inf"} 1000
http_server_requests_seconds_sum   142.7
http_server_requests_seconds_count 1000
```
Buckets are **cumulative**. Prefer histograms over summaries: they can be aggregated across pods. Native histograms (newer) give high resolution with fewer series.

## Naming
- `snake_case`, unit suffix in base units: `_seconds`, `_bytes`, `_total` for counters.
- `orders_payment_failures_total`, not `paymentFailuresCount`.

## Labels & cardinality
```
http_requests_total{service="orders", method="GET", route="/api/orders/{id}", status="200"}
```
Series count = product of label values. ✅ Bounded labels: method, status class, route template, region.
❌ **Never** use user IDs, order IDs, emails, full URLs, timestamps as labels → millions of series → Prometheus runs out of memory.

## Interview questions
<details><summary>Counter vs gauge?</summary>A counter only increases (resets on restart) and is analysed with rate/increase; a gauge is a current value that can go up or down.</details>
<details><summary>Histogram vs summary?</summary>Histograms expose buckets, so quantiles are computed at query time and can be aggregated across instances; summaries compute quantiles in the client and can't be meaningfully aggregated.</details>
<details><summary>What is high cardinality and why is it bad?</summary>Labels with many unique values create huge numbers of time series, increasing memory, storage and query cost — often crashing Prometheus.</details>

## Quick recap
Counter → rate; gauge → value; histogram → buckets + histogram_quantile. Keep labels bounded.
