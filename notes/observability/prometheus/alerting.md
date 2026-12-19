# Alerting & Alertmanager

> **Level:** Intermediate · Prometheus evaluates alerting rules (PromQL conditions).

## In one line

Prometheus evaluates alerting rules (PromQL conditions).

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Alerting & Alertmanager**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Prometheus evaluates alerting rules (PromQL conditions).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Page**

1. **Prometheus** → **Pending** (`condition true`): The alert is pending until it has held for 5 minutes.
2. **Pending** → **Prometheus** (`still true after 5m → firing`): Brief spikes never page anyone.
3. **Prometheus** → **Alertmanager** (`send 12 alerts (one per pod)`): Send 12 alerts (one per pod)
4. **Alertmanager** (`group into 1 notification`): Grouped by alertname + service, after group_wait 30s.
5. **Alertmanager** → **PagerDuty** (`route severity=page`): On-call gets one page with runbook and dashboard links.

**Inhibit & silence**

6. **Alertmanager** → **Inhibited** (`warnings suppressed`): ClusterDown is firing, so symptom warnings in that cluster are inhibited.
7. **Silence** → **Alertmanager** (`mute during deploy`): Planned work: create a silence.
8. **Alertmanager** → **Slack #alerts** (`only unmatched warnings`): Less noise, more signal.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Alertmanager routing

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

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **Alerting & Alertmanager** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Alerting & Alertmanager** locally.
- Copying a snippet from the internet without checking how **Alerting & Alertmanager** behaves under real production load.

## Interview corner

<details><summary>What does for: 5m do?</summary>
The condition must stay true for 5 minutes (alert is pending) before firing, which filters out brief spikes.
</details>

<details><summary>What's the difference between grouping, inhibition and silencing?</summary>
Grouping bundles related alerts into one notification; inhibition suppresses alerts when another (root cause) alert is firing; silencing mutes matching alerts for a set time.
</details>

<details><summary>Explain Alerting & Alertmanager in simple words.</summary>
Prometheus evaluates alerting rules (PromQL conditions). Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

## Quick revision

- **What it is:** Prometheus evaluates alerting rules (PromQL conditions).
- **Grouping**: 50 pods failing → one notification.
- **Inhibition**: suppress symptoms when the root cause alert fires.
- **Silences**: mute during maintenance (UI/amtool).
- Run Alertmanager as a 3-node cluster (gossip) for HA; it dedupes alerts from HA Prometheus pairs.
