# Logs with Loki

> **Loki** is "Prometheus for logs": it indexes only a small set of **labels** (app, namespace, level) and stores the raw log lines compressed in object storage. That makes it far cheaper than full-text indexing. You query it with **LogQL** in Grafana.

## Pipeline
```
pod stdout → Grafana Alloy / Promtail (DaemonSet) → adds labels from K8s metadata → Loki distributor
  → ingester (chunks in memory) → object storage (S3) + small index
Grafana → LogQL → Loki querier → fetch chunks by labels → grep in parallel
```

## LogQL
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

## Label best practices
- Few labels with bounded values: `cluster, namespace, app, container, level`.
- **Don't** label by user id, request id, trace id — put them in the log line and filter with `|=` or parsers.
- Too many label combinations = too many small streams = slow and expensive (same cardinality problem as Prometheus).

## Structured logging helps
Log JSON with consistent fields (`level`, `traceId`, `orderId`, `msg`) so `| json` works and Grafana can link `traceId` → Tempo.

## Comparison
| | Loki | Elasticsearch/OpenSearch |
|---|---|---|
| Index | Labels only | Full text |
| Cost | Low (object storage) | Higher (index storage, RAM) |
| Search | Label select + grep | Arbitrary full-text, fast |

## Interview questions
<details><summary>Why is Loki cheaper than Elasticsearch?</summary>It indexes only labels and keeps compressed log chunks in object storage; content is scanned at query time instead of being fully indexed upfront.</details>
<details><summary>How do you count errors per service from logs?</summary>`sum by (app) (rate({namespace="shop"} |= "ERROR" [5m]))` — a LogQL metric query.</details>

## Quick recap
Labels to select streams, filters/parsers to dig into lines, metric queries for counts. Keep labels low-cardinality; log JSON with traceId.
