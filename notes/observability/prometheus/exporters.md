# Exporters & Instrumentation

> Prometheus needs `/metrics` endpoints. Your **own apps** expose them via client libraries (instrumentation); third-party systems (Linux, MySQL, Redis, Kafka) are covered by **exporters** that translate their stats into Prometheus format.

## Common exporters
| Exporter | Metrics |
|---|---|
| **node_exporter** | Host CPU, memory, disk, network, filesystem |
| **cAdvisor / kubelet** | Container CPU/memory (built into Kubernetes) |
| **kube-state-metrics** | Kubernetes object state: deployments, pod phases, restarts |
| **blackbox_exporter** | Probes from outside: HTTP, TCP, ICMP, DNS, TLS expiry |
| mysqld / postgres / redis / kafka exporters | Database and broker internals |
| JMX exporter | Any JVM MBean |
| CloudWatch / YACE | AWS service metrics |

## Blackbox probing
```yaml
- job_name: blackbox-http
  metrics_path: /probe
  params: { module: [http_2xx] }
  static_configs: [{ targets: ["https://shop.example.com/health"] }]
  relabel_configs:
    - { source_labels: [__address__], target_label: __param_target }
    - { source_labels: [__param_target], target_label: instance }
    - { target_label: __address__, replacement: blackbox:9115 }
```
Gives `probe_success`, `probe_duration_seconds`, `probe_ssl_earliest_cert_expiry`.

## Instrumenting your code (Java client / Micrometer)
```java
Counter ordersCreated = Counter.builder("orders_created_total")
        .tag("channel", "app").register(registry);
Timer checkoutTimer = Timer.builder("checkout_duration_seconds")
        .publishPercentileHistogram().register(registry);

checkoutTimer.record(() -> checkout.process(cart));
ordersCreated.increment();
```
What to instrument — the **RED** method for services (Rate, Errors, Duration) and **USE** for resources (Utilization, Saturation, Errors).

## Pushgateway
Batch job → pushes final metrics → Pushgateway keeps them → Prometheus scrapes it.
```bash
echo "backup_last_success_timestamp_seconds $(date +%s)" | \
  curl --data-binary @- http://pushgateway:9091/metrics/job/nightly_backup
```
Only for short-lived jobs; not a general push mechanism (no `up`, stale values stay forever).

## Interview questions
<details><summary>How do you monitor a database that has no /metrics?</summary>Run its exporter (e.g. postgres_exporter) next to it; the exporter queries the DB's stats and exposes them in Prometheus format.</details>
<details><summary>When is the Pushgateway appropriate?</summary>For service-level batch jobs that finish before they can be scraped, e.g. a nightly backup reporting its last success time.</details>

## Quick recap
Exporters translate other systems; client libraries instrument your code (RED/USE); blackbox probes from outside; Pushgateway only for batch jobs.
