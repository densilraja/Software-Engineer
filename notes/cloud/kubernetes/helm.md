# Helm

> **Level:** Intermediate · Helm is the package manager for Kubernetes.

## In one line

Helm is the package manager for Kubernetes.

## Real-life analogy

Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly replaces any broken lift.

## Why it exists

- **Without it:** Without **Helm**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Helm is the package manager for Kubernetes.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Upgrade**

1. **Chart orders** → **helm** (`templates`): Templates use Go templating ({{ .Values.x }}).
2. **values-prod.yaml** → **helm** (`values`): Environment-specific values override the defaults.
3. **helm** → **API server** (`rendered YAML`): Helm renders plain manifests and sends them to the cluster.
4. **API server** → **Deployment etc.** (`rolling update`): Kubernetes rolls out the changes.
5. **helm** → **Release secret** (`save revision 5`): The release (manifests + values) is stored in the namespace.

**Rollback**

6. **Deployment etc.** (`v1.5.0 errors`): The new release misbehaves.
7. **Release secret** → **helm** (`load revision 4`): Load revision 4
8. **helm** → **API server** (`re-apply rev 4 as rev 6`): The old manifests are applied again as a new revision.
9. **API server** → **Deployment etc.** (`back to 1.4.2`): --atomic would have done this automatically on a failed upgrade.

## Small example

```bash
helm repo add bitnami https://charts.bitnami.com/bitnami
helm install orders ./orders -n shop -f values-prod.yaml
helm upgrade --install orders ./orders -n shop -f values-prod.yaml --set image.tag=1.5.1 --atomic
helm history orders -n shop
helm rollback orders 3 -n shop
helm template ./orders -f values-prod.yaml   # render locally, no cluster
helm lint ./orders
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Chart layout

```
orders/
  Chart.yaml          # name, version, appVersion, dependencies
  values.yaml         # defaults
  templates/
    deployment.yaml
    service.yaml
    _helpers.tpl
```

### Templating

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

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **Helm** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Helm** locally.
- Copying a snippet from the internet without checking how **Helm** behaves under real production load.

## Interview corner

<details><summary>Helm vs Kustomize?</summary>
Helm uses templates and values, with packaging, versioning and release history. Kustomize patches plain YAML with overlays, no templating language. Many teams use both.
</details>

<details><summary>How does helm rollback work?</summary>
Helm stores each release revision's rendered manifests; rollback re-applies a previous revision as a new revision.
</details>

<details><summary>Explain Helm in simple words.</summary>
Helm is the package manager for Kubernetes. Think of it like this: Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly replaces any broken lift.
</details>

## Quick revision

- **What it is:** Helm is the package manager for Kubernetes.
- **Kustomize**: no templates; base + overlays with patches (built into kubectl).
- **Argo CD / Flux** can deploy Helm charts from Git (GitOps).
- Helmfile for many releases.
- **Watch out:** Skipping the basics of Helm and jumping straight into advanced tuning before measuring.
