# Provisioning & Dashboards as Code

> Click-built dashboards drift and get lost. **Provisioning** loads data sources, dashboards and alert rules from **files** at startup; **Terraform**, **Grafonnet/Jsonnet** or the **Grafana Operator** let you manage them in Git with review and CI.

## File provisioning
```
/etc/grafana/provisioning/
  datasources/prometheus.yaml
  dashboards/provider.yaml
  alerting/rules.yaml
/var/lib/grafana/dashboards/orders.json
```
```yaml
# dashboards/provider.yaml
apiVersion: 1
providers:
  - name: services
    folder: Services
    type: file
    allowUiUpdates: false
    options: { path: /var/lib/grafana/dashboards, foldersFromFilesStructure: true }
```
In Kubernetes (kube-prometheus-stack), a ConfigMap labelled `grafana_dashboard: "1"` is picked up by a sidecar automatically.

## Terraform
```hcl
provider "grafana" {
  url  = "https://grafana.example.com"
  auth = var.grafana_token
}
resource "grafana_folder" "services" { title = "Services" }

resource "grafana_dashboard" "orders" {
  folder      = grafana_folder.services.id
  config_json = file("${path.module}/dashboards/orders.json")
}

resource "grafana_contact_point" "oncall" {
  name = "orders-oncall"
  slack { url = var.slack_webhook }
}
```

## Generating dashboards
- **Grafonnet** (Jsonnet library) or Grafana Foundation SDK (Go/TS/Python) to generate consistent dashboards for every service.
- Dashboard JSON exported from the UI is fine to start, then templatize with variables.

## Workflow
1. Edit dashboard in a dev Grafana, export JSON (or change code).
2. Commit → PR review → CI validates JSON / runs `terraform plan`.
3. Merge → applied to prod Grafana. UI edits blocked (`allowUiUpdates: false`) to avoid drift.

## Interview questions
<details><summary>Why manage dashboards as code?</summary>Version history, review, reproducibility across environments, recovery after loss, and consistent dashboards for all services.</details>

## Quick recap
Provisioning files, sidecar ConfigMaps, Terraform provider or Grafonnet — all keep Grafana config in Git and reviewed.
