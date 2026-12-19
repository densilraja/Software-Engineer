# Logs with Loki

> **Level:** Intermediate · Loki is "Prometheus for logs": it indexes only a small set of labels (app, namespace, level) and stores the raw log lines compressed in object storage.

## In one line

Loki is "Prometheus for logs": it indexes only a small set of labels (app, namespace, level) and stores the raw log lines compressed in object storage.

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Logs with Loki**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Loki is "Prometheus for logs": it indexes only a small set of labels (app, namespace, level) and stores the raw log lines compressed in object storage.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Ingest**

1. **orders pod** → **Alloy / Promtail** (`tail container logs`): The agent reads log files on each node.
2. **Alloy / Promtail** → **Loki** (`{namespace=shop, app=orders, level=error}`): Only a few bounded labels are attached and indexed.
3. **Loki** → **S3 chunks** (`store compressed chunks`): Log content isn't indexed, that's why it's cheap.

**Query**

4. **Grafana Explore** → **Loki** (`{app="orders"} |= "ERROR" | json`): Labels choose streams; filters and parsers scan the lines.
5. **Loki** → **S3 chunks** (`fetch matching chunks in parallel`): Fetch matching chunks in parallel
6. **Loki** → **Grafana Explore** (`lines + parsed fields`): Lines + parsed fields
7. **Grafana Explore** → **Tempo** (`traceId → open trace`): A derived field links each log line to its trace.

## Small example

```logql
{namespace="shop", app="orders"}                                   # stream selector (labels)
{app="orders"} |= "ERROR"                                           # line contains
{app="orders"} |= "timeout" != "health"                             # include / exclude
{app="orders"} | json | status >= 500 | line_format "{{.path}} {{.latency}}"   # parse JSON logs
{app="orders"} | logfmt | duration > 2s

# metrics from logs
sum by (app) (rate({namespace="shop"} |= "ERROR" [5m]))
topk(5, sum by (path) (count_over_time({app="orders"} | json | status="500" [1h])))
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Logs with Loki.

## Hands-on: more code and commands

### Pipeline

```
pod stdout → Grafana Alloy / Promtail (DaemonSet) → adds labels from K8s metadata → Loki distributor
  → ingester (chunks in memory) → object storage (S3) + small index
Grafana → LogQL → Loki querier → fetch chunks by labels → grep in parallel
```

## Real project use

Every **on-call engineer's war room** keeps Grafana open to watch live checkout health, latency, and error budgets.

## Common mistakes

- **Don't** label by user id, request id, trace id: put them in the log line and filter with `|=` or parsers.
- Too many label combinations = too many small streams = slow and expensive (same cardinality problem as Prometheus).
- Skipping the basics of **Logs with Loki** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why is Loki cheaper than Elasticsearch?</summary>
It indexes only labels and keeps compressed log chunks in object storage; content is scanned at query time instead of being fully indexed upfront.
</details>

<details><summary>How do you count errors per service from logs?</summary>
sum by (app) (rate({namespace="shop"} |= "ERROR" [5m])): a LogQL metric query.
</details>

<details><summary>Explain Logs with Loki in simple words.</summary>
Loki is "Prometheus for logs": it indexes only a small set of labels (app, namespace, level) and stores the raw log lines compressed in object storage. Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

## Quick revision

- **What it is:** Loki is "Prometheus for logs": it indexes only a small set of labels (app, namespace, level) and stores the raw log lines compressed in object storage.
- Few labels with bounded values: `cluster, namespace, app, container, level`.
- **Don't** label by user id, request id, trace id: put them in the log line and filter with `|=` or parsers.
- Too many label combinations = too many small streams = slow and expensive (same cardinality problem as Prometheus).
- **Watch out:** Don't label by user id, request id, trace id, put them in the log line and filter with |= or parsers.

<details><summary>Quick comparison table (extra reference)</summary>

| | Loki | Elasticsearch/OpenSearch |
|---|---|---|
| Index | Labels only | Full text |
| Cost | Low (object storage) | Higher (index storage, RAM) |
| Search | Label select + grep | Arbitrary full-text, fast |

</details>
