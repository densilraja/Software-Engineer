# PromQL

> **Level:** Intermediate · PromQL queries time series.

## In one line

PromQL queries time series.

## Real-life analogy

Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.

## Why it exists

- **Without it:** Without **PromQL**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** PromQL queries time series.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**p99**

1. **Raw series** → **rate()** (`rate(_bucket[5m])`): Rate of each histogram bucket.
2. **rate()** → **sum by (service)** (`sum by (le)`): Keep the le label, the quantile needs it.
3. **sum by (service)** → **p99 latency** (`histogram_quantile(0.99, …)`): Estimated 99th percentile across all pods.

**Error ratio**

4. **Raw series** → **Selector** (`pick orders series`): Label matchers select the series; [5m] makes a range vector.
5. **Selector** → **rate()** (`rate(...[5m])`): Turn ever-growing counters into requests per second.
6. **rate()** → **sum by (service)** (`sum by (service)`): Rate first, then sum across pods.
7. **sum by (service)** → **Error ratio** (`5xx rate / total rate`): A single number you can graph and alert on.

## Small example

```promql
sum by (service) (rate(http_server_requests_seconds_count[5m]))       # RPS per service
sum without (instance, pod) (...)
topk(5, sum by (uri) (rate(http_server_requests_seconds_count[5m])))
avg by (pod) (container_memory_working_set_bytes{namespace="shop"})
```

**Expected output:** Runs cleanly and confirms the expected behaviour for PromQL.

## Hands-on: more code and commands

### Selectors

```promql
http_server_requests_seconds_count{service="orders", status=~"5.."}   # instant vector
http_server_requests_seconds_count{service="orders"}[5m]              # range vector (5 min of samples)
```
Matchers: `=`, `!=`, `=~` (regex), `!~`.

### Rates

```promql
rate(http_server_requests_seconds_count[5m])        # per-second average over 5 min
irate(...[5m])                                       # last two samples (spiky)
increase(orders_created_total[1h])                   # total increase over 1h
```
Range should be ≥ 4× scrape interval.

### Common queries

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

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **PromQL** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **PromQL** locally.
- Copying a snippet from the internet without checking how **PromQL** behaves under real production load.

## Interview corner

<details><summary>Why must you use rate() on counters?</summary>
Raw counters only grow and reset on restarts; rate() gives the per-second increase and handles resets, which is what you actually want to graph or alert on.
</details>

<details><summary>How do you compute p95 latency across all pods?</summary>
histogram_quantile(0.95, sum by (le) (rate(..._bucket[5m]))): aggregate buckets by le first, then compute the quantile.
</details>

<details><summary>Explain PromQL in simple words.</summary>
PromQL queries time series. Think of it like this: Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.
</details>

## Quick revision

- **What it is:** PromQL queries time series.
- **Watch out:** Skipping the basics of PromQL and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `rate(_bucket[5m])` and finishes at `5xx rate / total rate`.
- **Remember the analogy:** Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.
- Practice **PromQL** once with a small snippet before moving to the next lesson.
