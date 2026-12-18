# Service Discovery & Relabeling

> **Level:** Intermediate · In Kubernetes and the cloud, targets come and go.

## In one line

In Kubernetes and the cloud, targets come and go.

## Real-life analogy

Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.

## Why it exists

- **Without it:** Without **Service Discovery & Relabeling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** In Kubernetes and the cloud, targets come and go.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **kubernetes_sd** → **K8s API** (`watch pods`): Prometheus watches the API server.
2. **kubernetes_sd** → **relabel_configs** (`target + __meta_kubernetes_*`): Each pod arrives with namespace, labels and annotations as meta labels.
3. **relabel_configs** → **orders pod** (`keep (annotation true) → namespace, app labels`): Matching targets are kept; meta labels become real labels.
4. **relabel_configs** → **redis pod** (`drop`): Non-matching targets are never scraped.
5. **ServiceMonitor** → **kubernetes_sd** (`Operator generates config`): With kube-prometheus-stack, a ServiceMonitor CRD produces this config for you.

## Small example

```yaml
# Minimal example: Service Discovery & Relabeling
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata: { name: orders, labels: { release: kube-prometheus-stack } }
spec:
  selector: { matchLabels: { app: orders } }
  endpoints: [{ port: http, path: /actuator/prometheus, interval: 15s }]
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Kubernetes discovery

```yaml
- job_name: kubernetes-pods
  kubernetes_sd_configs: [{ role: pod }]
  relabel_configs:
    # keep only pods annotated prometheus.io/scrape: "true"
    - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]
      action: keep
      regex: "true"
    # use annotated path, default /metrics
    - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_path]
      target_label: __metrics_path__
      regex: (.+)
    # copy useful metadata into real labels
    - source_labels: [__meta_kubernetes_namespace]
      target_label: namespace
    - source_labels: [__meta_kubernetes_pod_label_app]
      target_label: app
```
Roles: `node`, `pod`, `service`, `endpoints`/`endpointslice`, `ingress`.

## Real project use

On a **live production cluster**, Prometheus watches request rate, errors, and latency so your team knows about a slowdown before Twitter does.

## Common mistakes

- Skipping the basics of **Service Discovery & Relabeling** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Service Discovery & Relabeling** locally.
- Copying a snippet from the internet without checking how **Service Discovery & Relabeling** behaves under real production load.

## Interview corner

<details><summary>How does Prometheus find pods to scrape?</summary>
kubernetes_sd_configs watches the API server for pods/endpoints; relabel rules keep the annotated ones and turn metadata into labels. With the Operator, ServiceMonitors declare this.
</details>

<details><summary>relabel_configs vs metric_relabel_configs?</summary>
The first rewrites/filters targets before scraping; the second rewrites/drops individual series after scraping, before storage.
</details>

<details><summary>Explain Service Discovery & Relabeling in simple words.</summary>
In Kubernetes and the cloud, targets come and go. Think of it like this: Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.
</details>

## Quick revision

- **What it is:** In Kubernetes and the cloud, targets come and go.
- job_name: kubernetes-pods
- **Watch out:** Skipping the basics of Service Discovery & Relabeling and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `watch pods` and finishes at `Operator generates config`.
- **Remember the analogy:** Think of Prometheus like a security guard recording the temperature of every room on a clipboard every 15 seconds.

<details><summary>Quick comparison table (extra reference)</summary>

| Action | Effect |
|---|---|
| `keep` / `drop` | Filter targets by regex |
| `replace` | Set a label from others (default) |
| `labelmap` | Copy many `__meta_*` labels by pattern |
| `labeldrop` / `labelkeep` | Remove labels |
| `hashmod` | Shard targets across Prometheus servers |

</details>
