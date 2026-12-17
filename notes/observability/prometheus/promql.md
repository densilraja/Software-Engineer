# PromQL

> **PromQL** queries time series. You select series by name and labels, turn counters into rates over a **range**, and **aggregate** across labels. It powers dashboards, alerts and recording rules.

## Selectors
```promql
http_server_requests_seconds_count{service="orders", status=~"5.."}   # instant vector
http_server_requests_seconds_count{service="orders"}[5m]              # range vector (5 min of samples)
```
Matchers: `=`, `!=`, `=~` (regex), `!~`.

## Rates
```promql
rate(http_server_requests_seconds_count[5m])        # per-second average over 5 min
irate(...[5m])                                       # last two samples (spiky)
increase(orders_created_total[1h])                   # total increase over 1h
```
Range should be ≥ 4× scrape interval.

## Aggregation
```promql
sum by (service) (rate(http_server_requests_seconds_count[5m]))       # RPS per service
sum without (instance, pod) (...)
topk(5, sum by (uri) (rate(http_server_requests_seconds_count[5m])))
avg by (pod) (container_memory_working_set_bytes{namespace="shop"})
```
Rule: **rate first, then sum** (`sum(rate(x[5m]))`, never `rate(sum(x))`).

## Common queries
```promql
# Error ratio
sum(rate(http_server_requests_seconds_count{status=~"5.."}[5m]))
  / sum(rate(http_server_requests_seconds_count[5m]))

# p99 latency per service
histogram_quantile(0.99,
  sum by (le, service) (rate(http_server_requests_seconds_bucket[5m])))

# Targets down
up == 0

# Disk full in 4 hours?
predict_linear(node_filesystem_avail_bytes{mountpoint="/"}[6h], 4 * 3600) < 0

# CPU usage %
100 * (1 - avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])))
```

## Operators & functions
Arithmetic and comparison between vectors (label matching with `on()` / `ignoring()`, `group_left`), `absent()`, `clamp_min()`, `*_over_time()`, `offset 1w` for week-over-week, subqueries `max_over_time(rate(x[5m])[1h:])`.

## Interview questions
<details><summary>Why must you use rate() on counters?</summary>Raw counters only grow and reset on restarts; rate() gives the per-second increase and handles resets, which is what you actually want to graph or alert on.</details>
<details><summary>How do you compute p95 latency across all pods?</summary>histogram_quantile(0.95, sum by (le) (rate(..._bucket[5m]))) — aggregate buckets by le first, then compute the quantile.</details>

## Quick recap
Select by labels → rate over a range → sum by labels → histogram_quantile for latency. Rate before sum.
