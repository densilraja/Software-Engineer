# Provisioning & Dashboards as Code

> **Level:** Intermediate · Click-built dashboards drift and get lost.

## In one line

Click-built dashboards drift and get lost.

## Real-life analogy

Think of Grafana like the live scoreboard at a cricket stadium: pulling live numbers from the scorers and showing them clearly on one screen.

## Why it exists

- **Without it:** Without **Provisioning & Dashboards as Code**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Click-built dashboards drift and get lost.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Kubernetes sidecar**

1. **Git repo** → **ConfigMap** (`Argo CD syncs ConfigMap`): In kube-prometheus-stack, dashboards can ship as ConfigMaps.
2. **ConfigMap** → **Grafana prod** (`sidecar loads it`): A sidecar watches labelled ConfigMaps and provisions them.
3. **Grafana prod** (`UI edit blocked → no drift`): AllowUiUpdates: false keeps Git the source of truth.

**Terraform path**

4. **Engineer** → **Git repo** (`commit dashboard JSON`): Dashboards live in Git like code.
5. **Git repo** → **Pull request** (`open PR`): Reviewers see the diff; CI validates JSON and runs plan.
6. **Pull request** → **CI** (`merge`): Merge
7. **CI** → **Grafana prod** (`grafana_dashboard resource`): The Terraform provider updates Grafana.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### File provisioning

```
/etc/grafana/provisioning/
  datasources/prometheus.yaml
  dashboards/provider.yaml
  alerting/rules.yaml
/var/lib/grafana/dashboards/orders.json
```
In Kubernetes (kube-prometheus-stack), a ConfigMap labelled `grafana_dashboard: "1"` is picked up by a sidecar automatically.

### Terraform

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

## Real project use

Every **on-call engineer's war room** keeps Grafana open to watch live checkout health, latency, and error budgets.

## Common mistakes

- Skipping the basics of **Provisioning & Dashboards as Code** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Provisioning & Dashboards as Code** locally.
- Copying a snippet from the internet without checking how **Provisioning & Dashboards as Code** behaves under real production load.

## Interview corner

<details><summary>Why manage dashboards as code?</summary>
Version history, review, reproducibility across environments, recovery after loss, and consistent dashboards for all services.
</details>

<details><summary>Explain Provisioning & Dashboards as Code in simple words.</summary>
Click-built dashboards drift and get lost. Think of it like this: Think of Grafana like the live scoreboard at a cricket stadium: pulling live numbers from the scorers and showing them clearly on one screen.
</details>

<details><summary>When would you use Provisioning & Dashboards as Code in a real backend project?</summary>
Every on-call engineer's war room keeps Grafana open to watch live checkout health, latency, and error budgets. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Click-built dashboards drift and get lost.
- **Grafonnet** (Jsonnet library) or Grafana Foundation SDK (Go/TS/Python) to generate consistent dashboards for every service.
- Dashboard JSON exported from the UI is fine to start, then templatize with variables.
- **Watch out:** Skipping the basics of Provisioning & Dashboards as Code and jumping straight into advanced tuning before…
- **In the animation:** starts with `Argo CD syncs ConfigMap` and finishes at `grafana_dashboard resource`.
