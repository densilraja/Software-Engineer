# ELK / EFK Stack

> Centralize logs from dozens of ephemeral containers into one searchable index: collect with Fluent Bit/Logstash, store in Elasticsearch, search in Kibana.

## Components

- **E — Elasticsearch:** distributed full-text search & analytics engine (inverted indexes, shards, ILM retention).
- **L / F — Logstash / Fluentd / Fluent Bit:** collects, parses, enriches and ships logs. (Fluent Bit is tiny C-based, popular as a Kubernetes DaemonSet.)
- **K — Kibana:** UI for searching (KQL), visualizing and building log dashboards. *(Alternative: Grafana + Loki — see [Grafana](#lesson=grafana).)*

## Runnable example

```text
# Kibana Query Language (KQL)
service: "orders" and level: "ERROR" and duration_ms > 500
```

## Common pitfalls (watch out)

- **Watch out:** Configure Index Lifecycle Management (ILM) to roll over and delete old indexes (e.g. hot 7d → delete 30d) so Elasticsearch doesn't run out of disk.

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints

## Interview questions

<details><summary>Why choose Grafana Loki instead of Elasticsearch?</summary>
Loki only indexes metadata labels (like service, level) rather than the full text of every log line, making it much cheaper to run — though full-text searches over huge time ranges are slower.
</details>

## Quick recap

- ELK = Elasticsearch + Logstash + Kibana. EFK swaps Logstash for Fluentd/Fluent Bit.
- Always enforce ILM retention policies.
