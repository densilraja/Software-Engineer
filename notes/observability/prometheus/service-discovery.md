# Service Discovery & Relabeling

> In Kubernetes and the cloud, targets come and go. **Service discovery** asks the platform for the current list of targets with metadata labels (`__meta_*`); **relabeling** filters and reshapes those labels before scraping.

## Kubernetes discovery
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

## Prometheus Operator
In practice on Kubernetes you install **kube-prometheus-stack** and declare targets with CRDs:
```yaml
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata: { name: orders, labels: { release: kube-prometheus-stack } }
spec:
  selector: { matchLabels: { app: orders } }
  endpoints: [{ port: http, path: /actuator/prometheus, interval: 15s }]
```
The operator generates the scrape config. `PodMonitor` for pods without a Service, `PrometheusRule` for alerts.

## Other SD mechanisms
`ec2_sd_configs` (filter by tags), `consul_sd_configs`, `file_sd_configs` (JSON files written by your tooling), `dns_sd_configs`.

## Relabeling actions
| Action | Effect |
|---|---|
| `keep` / `drop` | Filter targets by regex |
| `replace` | Set a label from others (default) |
| `labelmap` | Copy many `__meta_*` labels by pattern |
| `labeldrop` / `labelkeep` | Remove labels |
| `hashmod` | Shard targets across Prometheus servers |

`relabel_configs` act on **targets before scraping**; `metric_relabel_configs` act on **scraped series** (e.g. drop a noisy high-cardinality metric).

## Interview questions
<details><summary>How does Prometheus find pods to scrape?</summary>kubernetes_sd_configs watches the API server for pods/endpoints; relabel rules keep the annotated ones and turn metadata into labels. With the Operator, ServiceMonitors declare this.</details>
<details><summary>relabel_configs vs metric_relabel_configs?</summary>The first rewrites/filters targets before scraping; the second rewrites/drops individual series after scraping, before storage.</details>

## Quick recap
SD lists targets with __meta labels; relabeling keeps, drops and renames. On Kubernetes, use ServiceMonitors via the Prometheus Operator.
