# Grafana Alerting

> **Grafana Alerting** evaluates rules against any data source (Prometheus, Loki, CloudWatch, SQL), then uses **notification policies** to route alerts to **contact points** (Slack, email, PagerDuty, Teams, webhooks). It's built on Alertmanager concepts.

## Building blocks
| Concept | Meaning |
|---|---|
| **Alert rule** | Query + expressions (reduce, math, threshold) + evaluation interval + pending period |
| **Labels** | `severity=critical`, `team=orders` — used for routing |
| **Contact point** | Where to send (Slack channel, PagerDuty service) |
| **Notification policy** | Tree that matches labels → contact point, grouping, timing |
| **Silence** | Mute matching alerts for a period |
| **Mute timing** | Recurring quiet hours (e.g. weekends for non-critical) |

## Rule example
1. Query A (Prometheus): `sum(rate(http_server_requests_seconds_count{application="orders",status=~"5.."}[5m])) / sum(rate(http_server_requests_seconds_count{application="orders"}[5m]))`
2. Expression B: Reduce A → last
3. Expression C: Threshold B > 0.05
4. Evaluate every 1m, pending 5m.
5. Labels: `severity=critical, team=orders`; summary + runbook URL + dashboard/panel link.

States: Normal → Pending → Firing → (Recovering) → Normal. "No data" and "Error" states are configurable — decide whether missing data should alert.

## Grafana vs Prometheus alerting
| | Prometheus + Alertmanager | Grafana Alerting |
|---|---|---|
| Data sources | Prometheus only | Any |
| Config | YAML in Git | UI, API, Terraform, provisioning files |
| Best for | Platform metric alerts as code | Mixed sources, teams who live in Grafana |
Many orgs keep core infra alerts in Prometheus rules and use Grafana for logs/SQL/cloud alerts.

## Interview questions
<details><summary>What is a notification policy?</summary>A routing tree that matches alert labels to contact points, with grouping and timing settings; child policies override the default route.</details>
<details><summary>How should no-data be handled?</summary>Decide per rule: for a heartbeat metric no data should alert (something stopped reporting); for sparse error metrics it should be treated as OK.</details>

## Quick recap
Rule (query → reduce → threshold, pending) + labels → notification policy → contact point. Silences and mute timings reduce noise.
