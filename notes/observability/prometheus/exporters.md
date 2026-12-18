# Exporters & Instrumentation

> **Level:** Intermediate · Prometheus needs /metrics endpoints.

## In one line

Prometheus needs /metrics endpoints.

## Real-life analogy

Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.

## Why it exists

- **Without it:** Without **Exporters & Instrumentation**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Prometheus needs /metrics endpoints.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **postgres_exporter** → **PostgreSQL** (`query stats`): The exporter reads the DB's internal stats…
2. **Prometheus** → **postgres_exporter** (`scrape`): …and exposes them as Prometheus metrics.
3. **Prometheus** → **Spring app** (`scrape /actuator/prometheus`): Your own code exposes RED metrics directly.
4. **Prometheus** → **blackbox_exporter** (`/probe?target=https://shop`): Blackbox checks from the outside: up, latency, TLS expiry.
5. **Nightly backup** → **Pushgateway** (`push last_success_timestamp`): Short jobs push before exiting…
6. **Prometheus** → **Pushgateway** (`scrape`): …and Prometheus scrapes the gateway.

## Small example

```java
// Minimal example: Exporters & Instrumentation
Counter ordersCreated = Counter.builder("orders_created_total")
        .tag("channel", "app").register(registry);
Timer checkoutTimer = Timer.builder("checkout_duration_seconds")
        .publishPercentileHistogram().register(registry);

checkoutTimer.record(() -> checkout.process(cart));
ordersCreated.increment();
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Blackbox probing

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

### Pushgateway

Batch job → pushes final metrics → Pushgateway keeps them → Prometheus scrapes it.
```bash
echo "backup_last_success_timestamp_seconds $(date +%s)" | \
  curl --data-binary @- http://pushgateway:9091/metrics/job/nightly_backup
```
Only for short-lived jobs; not a general push mechanism (no `up`, stale values stay forever).

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **Exporters & Instrumentation** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Exporters & Instrumentation** locally.
- Copying a snippet from the internet without checking how **Exporters & Instrumentation** behaves under real production load.

## Interview corner

<details><summary>How do you monitor a database that has no /metrics?</summary>
Run its exporter (e.g. postgres_exporter) next to it; the exporter queries the DB's stats and exposes them in Prometheus format.
</details>

<details><summary>When is the Pushgateway appropriate?</summary>
For service-level batch jobs that finish before they can be scraped, e.g. a nightly backup reporting its last success time.
</details>

<details><summary>Explain Exporters & Instrumentation in simple words.</summary>
Prometheus needs /metrics endpoints. Think of it like this: Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.
</details>

## Quick revision

- **What it is:** Prometheus needs /metrics endpoints.
- job_name: blackbox-http
- **Watch out:** Skipping the basics of Exporters & Instrumentation and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `query stats` and finishes at `scrape`.
- **Remember the analogy:** Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.

<details><summary>Quick comparison table (extra reference)</summary>

| Exporter | Metrics |
|---|---|
| **node_exporter** | Host CPU, memory, disk, network, filesystem |
| **cAdvisor / kubelet** | Container CPU/memory (built into Kubernetes) |
| **kube-state-metrics** | Kubernetes object state: deployments, pod phases, restarts |
| **blackbox_exporter** | Probes from outside: HTTP, TCP, ICMP, DNS, TLS expiry |
| mysqld / postgres / redis / kafka exporters | Database and broker internals |
| JMX exporter | Any JVM MBean |
| CloudWatch / YACE | AWS service metrics |

</details>
