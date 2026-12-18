# ELK / EFK Stack

> **Level:** Intermediate · Centralize logs from dozens of ephemeral containers into one searchable index: collect with Fluent Bit/Logstash, store in Elasticsearch, search in Kibana.

## In one line

Centralize logs from dozens of ephemeral containers into one searchable index: collect with Fluent Bit/Logstash, store in Elasticsearch, search in Kibana.

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **ELK / EFK Stack**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Centralize logs from dozens of ephemeral containers into one searchable index: collect with Fluent Bit/Logstash, store in Elasticsearch, search in Kibana.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **K8s Pods** → **Fluent Bit** (`tail /var/log`): Fluent Bit reads container stdout without touching app code.
2. **Fluent Bit** → **Elasticsearch** (`bulk JSON`): Batches parsed JSON documents into daily Elasticsearch indexes.
3. **Elasticsearch** → **Kibana** (`query results`): Engineers search across all pods in milliseconds.

## Small example

```text
# Kibana Query Language (KQL)
service: "orders" and level: "ERROR" and duration_ms > 500
```

**Expected output:** Runs cleanly and confirms the expected behaviour for ELK / EFK Stack.

## Real project use

When a customer says **'my UPI payment went through but my order failed'**, this lets on-call engineers trace the exact error in under a minute.

## Common mistakes

- Skipping the basics of **ELK / EFK Stack** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **ELK / EFK Stack** locally.
- Copying a snippet from the internet without checking how **ELK / EFK Stack** behaves under real production load.

## Interview corner

<details><summary>Why choose Grafana Loki instead of Elasticsearch?</summary>
Loki only indexes metadata labels (like service, level) rather than the full text of every log line, making it much cheaper to run — though full-text searches over huge time ranges are slower.
</details>

<details><summary>Explain ELK / EFK Stack in simple words.</summary>
Centralize logs from dozens of ephemeral containers into one searchable index: collect with Fluent Bit/Logstash, store in Elasticsearch, search in Kibana. Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

<details><summary>When would you use ELK / EFK Stack in a real backend project?</summary>
When a customer says 'my UPI payment went through but my order failed', this lets on-call engineers trace the exact error in under a minute. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Centralize logs from dozens of ephemeral containers into one searchable index: collect with Fluent Bit/Logstash, store in Elasticsearch, search in Kibana.
- ELK = Elasticsearch + Logstash + Kibana. EFK swaps Logstash for Fluentd/Fluent Bit.
- Always enforce ILM retention policies.
- **E — Elasticsearch:** distributed full-text search & analytics engine (inverted indexes, shards, ILM retention).
- **L / F — Logstash / Fluentd / Fluent Bit:** collects, parses, enriches and ships logs. (Fluent Bit is tiny C-based, popular as a Kubernetes DaemonSet.)

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints
