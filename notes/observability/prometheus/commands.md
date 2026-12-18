# Prometheus Commands & API Cheat Sheet

> **Level:** Beginner · Run Prometheus locally, validate configs with promtool, query through the HTTP API, and manage Alertmanager with amtool.

## In one line

Run Prometheus locally, validate configs with promtool, query through the HTTP API, and manage Alertmanager with amtool.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Prometheus Commands & API Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Run Prometheus locally, validate configs with promtool, query through the HTTP API, and manage Alertmanager with amtool.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **CI pipeline** → **promtool** (`check config + test rules`): Fail the PR if rules are broken.
2. **promtool** → **Config deployed** (`pass`): Pass
3. **curl / jq** → **Prometheus** (`POST /-/reload`): Load the new rules without restarting.
4. **curl / jq** → **Prometheus** (`GET /api/v1/query?query=up`): Query from scripts with jq.
5. **curl / jq** → **Alertmanager** (`amtool silence add … --duration=2h`): Mute an alert during a planned deploy.

## Small example

```bash
amtool check-config alertmanager.yml
amtool --alertmanager.url=http://localhost:9093 alert query
amtool --alertmanager.url=http://localhost:9093 silence add alertname=OrdersHighErrorRate \
  --duration=2h --comment="deploying v1.5.0" --author=densil
amtool --alertmanager.url=http://localhost:9093 silence query
amtool --alertmanager.url=http://localhost:9093 silence expire <id>
amtool config routes test --config.file=alertmanager.yml severity=page team=orders   # which receiver?
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Run locally

```bash
docker run -d --name prom -p 9090:9090 \
  -v "$PWD/prometheus.yml:/etc/prometheus/prometheus.yml" \
  -v "$PWD/rules:/etc/prometheus/rules" \
  prom/prometheus:v3.1.0 --config.file=/etc/prometheus/prometheus.yml --web.enable-lifecycle
docker run -d --name node -p 9100:9100 prom/node-exporter
open http://localhost:9090        # UI: Graph, Alerts, Status → Targets
```

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **Prometheus Commands & API Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Prometheus Commands & API Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **Prometheus Commands & API Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>How do you check why a target isn't being scraped?</summary>
Status → Targets in the UI or /api/v1/targets: shows health, last error and labels; then check ServiceMonitor selectors / relabeling and network access to /metrics.
</details>

<details><summary>How do you test alert rules?</summary>
promtool check rules for syntax and promtool test rules with input series and expected alerts for behaviour, in CI.
</details>

<details><summary>Explain Prometheus Commands & API Cheat Sheet in simple words.</summary>
Run Prometheus locally, validate configs with promtool, query through the HTTP API, and manage Alertmanager with amtool. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** Run Prometheus locally, validate configs with promtool, query through the HTTP API, and manage Alertmanager with amtool.
- **Watch out:** Skipping the basics of Prometheus Commands & API Cheat Sheet and jumping straight into advanced tuning before…
- **In the animation:** starts with `check config + test rules` and finishes at `amtool silence add … --duration=2h`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Prometheus Commands & API Cheat Sheet** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
promtool check config prometheus.yml
promtool check rules rules/*.yml
promtool test rules tests/alerts_test.yml          # unit-test alert rules
promtool query instant http://localhost:9090 'up'
promtool query range --start=$(date -d '-1h' +%s) --end=$(date +%s) --step=60s http://localhost:9090 \
  'sum(rate(http_server_requests_seconds_count[5m]))'
promtool tsdb analyze /prometheus                  # cardinality: top metrics & labels
curl -s localhost:8080/actuator/prometheus | promtool check metrics   # lint exposition format
```

```bash
curl -s 'localhost:9090/api/v1/query?query=up' | jq '.data.result[] | {job: .metric.job, value: .value[1]}'
curl -s 'localhost:9090/api/v1/query' --data-urlencode \
  'query=histogram_quantile(0.95, sum by (le) (rate(http_server_requests_seconds_bucket[5m])))' | jq
curl -s 'localhost:9090/api/v1/query_range' --data-urlencode 'query=rate(node_cpu_seconds_total{mode="user"}[5m])' \
  --data-urlencode "start=$(date -d '-1h' +%s)" --data-urlencode "end=$(date +%s)" --data-urlencode 'step=60' | jq '.data.result | length'
curl -s localhost:9090/api/v1/targets | jq '.data.activeTargets[] | {job: .labels.job, health}'
curl -s localhost:9090/api/v1/rules | jq '.data.groups[].rules[] | {name, state}'
curl -s localhost:9090/api/v1/alerts | jq
curl -s 'localhost:9090/api/v1/label/__name__/values' | jq '.data | length'     # number of metric names
curl -s localhost:9090/api/v1/status/tsdb | jq '.data.seriesCountByMetricName[:10]'
curl -X POST localhost:9090/-/reload            # reload config (needs --web.enable-lifecycle)
curl -s localhost:9090/-/healthy
```

```bash
amtool check-config alertmanager.yml
amtool --alertmanager.url=http://localhost:9093 alert query
amtool --alertmanager.url=http://localhost:9093 silence add alertname=OrdersHighErrorRate \
  --duration=2h --comment="deploying v1.5.0" --author=densil
amtool --alertmanager.url=http://localhost:9093 silence query
amtool --alertmanager.url=http://localhost:9093 silence expire <id>
amtool config routes test --config.file=alertmanager.yml severity=page team=orders   # which receiver?
```

```bash
helm install kps prometheus-community/kube-prometheus-stack -n monitoring --create-namespace
kubectl -n monitoring port-forward svc/kps-kube-prometheus-stack-prometheus 9090
kubectl get servicemonitors,podmonitors,prometheusrules -A
```
