# Grafana Alerting

> **Level:** Intermediate · Grafana Alerting evaluates rules against any data source (Prometheus, Loki, CloudWatch, SQL), then uses notification policies to route alerts to contact points (Slack,…

## In one line

Grafana Alerting evaluates rules against any data source (Prometheus, Loki, CloudWatch, SQL), then uses notification policies to route alerts to contact points (Slack,…

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Grafana Alerting**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Grafana Alerting evaluates rules against any data source (Prometheus, Loki, CloudWatch, SQL), then uses notification policies to route alerts to contact points (Slack,…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Alert rule** → **Data source** (`evaluate every 1m`): Any data source can back a Grafana alert.
2. **Alert rule** → **Pending 5m** (`5.4% > 5%`): Condition true → Pending.
3. **Pending 5m** → **Notification policy** (`Firing with labels`): After the pending period the alert fires with its labels.
4. **Notification policy** → **PagerDuty** (`severity=critical → page`): Policies route by labels.
5. **Notification policy** → **Slack contact point** (`also notify team channel`): Continue-matching sends to several contact points.
6. **Mute timing** → **Notification policy** (`suppress warnings on weekends`): Mute timings and silences reduce noise.

## Small example

```bash
# Quick check command for Grafana Alerting
echo "Testing Grafana Alerting" # runs cleanly in your shell
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

Every **on-call engineer's war room** keeps Grafana open to watch live checkout health, latency, and error budgets.

## Common mistakes

- Skipping the basics of **Grafana Alerting** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Grafana Alerting** locally.
- Copying a snippet from the internet without checking how **Grafana Alerting** behaves under real production load.

## Interview corner

<details><summary>What is a notification policy?</summary>
A routing tree that matches alert labels to contact points, with grouping and timing settings; child policies override the default route.
</details>

<details><summary>How should no-data be handled?</summary>
Decide per rule: for a heartbeat metric no data should alert (something stopped reporting); for sparse error metrics it should be treated as OK.
</details>

<details><summary>Explain Grafana Alerting in simple words.</summary>
Grafana Alerting evaluates rules against any data source (Prometheus, Loki, CloudWatch, SQL), then uses notification policies to route alerts to contact points (Slack,… Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

## Quick revision

- **What it is:** Grafana Alerting evaluates rules against any data source (Prometheus, Loki, CloudWatch, SQL), then uses notification policies to route alerts to contact points (Slack,…
- **Watch out:** Skipping the basics of Grafana Alerting and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `evaluate every 1m` and finishes at `suppress warnings on weekends`.
- **Remember the analogy:** Think of it like a CCTV camera and bell in a jewellery shop.
- Practice **Grafana Alerting** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Concept | Meaning |
|---|---|
| **Alert rule** | Query + expressions (reduce, math, threshold) + evaluation interval + pending period |
| **Labels** | `severity=critical`, `team=orders` - used for routing |
| **Contact point** | Where to send (Slack channel, PagerDuty service) |
| **Notification policy** | Tree that matches labels → contact point, grouping, timing |
| **Silence** | Mute matching alerts for a period |
| **Mute timing** | Recurring quiet hours (e.g. weekends for non-critical) |

</details>
