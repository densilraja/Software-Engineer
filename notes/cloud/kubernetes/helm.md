# Helm

> **Helm** is the package manager for Kubernetes. A **chart** is a folder of templated YAML plus default **values**; installing it with your values creates a **release**, which Helm can upgrade and roll back.

## Chart layout
```
orders/
  Chart.yaml          # name, version, appVersion, dependencies
  values.yaml         # defaults
  templates/
    deployment.yaml
    service.yaml
    _helpers.tpl
```

## Templating
```yaml
# templates/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ include "orders.fullname" . }}
spec:
  replicas: {{ .Values.replicaCount }}
  template:
    metadata:
      annotations:
        checksum/config: {{ include (print $.Template.BasePath "/configmap.yaml") . | sha256sum }}
    spec:
      containers:
        - name: app
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
          resources: {{- toYaml .Values.resources | nindent 12 }}
```
```yaml
# values-prod.yaml
replicaCount: 4
image: { repository: ghcr.io/acme/orders, tag: 1.5.0 }
```

## Commands
```bash
helm repo add bitnami https://charts.bitnami.com/bitnami
helm install orders ./orders -n shop -f values-prod.yaml
helm upgrade --install orders ./orders -n shop -f values-prod.yaml --set image.tag=1.5.1 --atomic
helm history orders -n shop
helm rollback orders 3 -n shop
helm template ./orders -f values-prod.yaml   # render locally, no cluster
helm lint ./orders
```
`--atomic` rolls back automatically if the upgrade fails.

## How it works
Helm renders templates with values → sends manifests to the API server → stores the release (rendered manifest + values) as a Secret in the namespace. Each upgrade = new revision; rollback re-applies an old revision.

## Alternatives & companions
- **Kustomize**: no templates; base + overlays with patches (built into kubectl).
- **Argo CD / Flux** can deploy Helm charts from Git (GitOps).
- Helmfile for many releases.

## Interview questions
<details><summary>Helm vs Kustomize?</summary>Helm uses templates and values, with packaging, versioning and release history. Kustomize patches plain YAML with overlays, no templating language. Many teams use both.</details>
<details><summary>How does helm rollback work?</summary>Helm stores each release revision's rendered manifests; rollback re-applies a previous revision as a new revision.</details>

## Quick recap
Chart = templates + values; release = installed instance with revision history; upgrade --install --atomic for CI, rollback for quick recovery.
