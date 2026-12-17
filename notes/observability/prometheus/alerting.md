# Alerting & Alertmanager

> Prometheus evaluates **alerting rules** (PromQL conditions). When a condition holds for the `for` duration the alert **fires** and is sent to **Alertmanager**, which **groups**, **deduplicates**, **inhibits**, **silences** and **routes** notifications to the right team.

## Alert rule
```yaml
groups:
  - name: orders.rules
    rules:
      - alert: OrdersHighErrorRate
        expr: |
          sum(rate(http_server_requests_seconds_count{service="orders",status=~"5.."}[5m]))
            / sum(rate(http_server_requests_seconds_count{service="orders"}[5m])) > 0.05
        for: 5m
        labels: { severity: page, team: orders }
        annotations:
          summary: "Orders 5xx > 5% for 5 minutes"
          runbook_url: https://wiki.example.com/runbooks/orders-errors
          dashboard: https://grafana.example.com/d/orders
```
States: **inactive** → condition true → **pending** (waiting `for`) → **firing** → resolved.

## Alertmanager routing
```yaml
route:
  receiver: default-slack
  group_by: [alertname, service]
  group_wait: 30s          # wait to batch the first notification
  group_interval: 5m       # wait before sending updates for a group
  repeat_interval: 4h
  routes:
    - matchers: [severity="page"]
      receiver: pagerduty-oncall
    - matchers: [team="payments"]
      receiver: payments-slack
inhibit_rules:
  - source_matchers: [alertname="ClusterDown"]
    target_matchers: [severity="warning"]
    equal: [cluster]
receivers:
  - name: pagerduty-oncall
    pagerduty_configs: [{ routing_key: "<secret>" }]
  - name: default-slack
    slack_configs: [{ channel: "#alerts" }]
```
- **Grouping**: 50 pods failing → one notification.
- **Inhibition**: suppress symptoms when the root cause alert fires.
- **Silences**: mute during maintenance (UI/amtool).
- Run Alertmanager as a 3-node cluster (gossip) for HA; it dedupes alerts from HA Prometheus pairs.

## Good alerts
- Alert on **symptoms users feel** (error rate, latency, SLO burn rate), not every cause (CPU 80%).
- Every page must be actionable with a runbook.
- Use **multi-window burn-rate** alerts for SLOs (e.g. 2% of monthly error budget in 1h).
- Warnings go to chat; pages only for urgent issues.

## Interview questions
<details><summary>What does `for: 5m` do?</summary>The condition must stay true for 5 minutes (alert is pending) before firing, which filters out brief spikes.</details>
<details><summary>What's the difference between grouping, inhibition and silencing?</summary>Grouping bundles related alerts into one notification; inhibition suppresses alerts when another (root cause) alert is firing; silencing mutes matching alerts for a set time.</details>

## Quick recap
PromQL rule + for → firing → Alertmanager groups, inhibits, silences, routes. Alert on symptoms, link runbooks.
