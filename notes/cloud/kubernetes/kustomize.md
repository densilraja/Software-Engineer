# Kustomize Overlays (vs Helm)

> **Level:** Intermediate · Built straight into `kubectl`, Kustomize lets you keep one clean base YAML and apply small per-environment patches for dev, staging, and prod.

## In one line

Built straight into `kubectl`, Kustomize lets you keep one clean base YAML and apply small per-environment patches for dev, staging, and prod.

## Real-life analogy

Instead of maintaining three separate 20-page wedding menus for three cities, you print one base menu and clip a small sticky note on top saying 'Mumbai: 4 counters, Pune: 2 counters'.

## Why it exists

- **Without it:** You copy-paste Deployment YAML into `dev/`, `staging/`, and `prod/` folders — and inevitably forget to copy a security fix to prod.
- **With it:** One shared `base/` defines the app, and tiny `overlays/prod/` files only override replica count, image tag, and memory limits.

## How it works

Each numbered step below matches one move in the animation above.

1. **base/** → **kubectl -k** (`load base`): Reads the shared order-api Deployment and Service.
2. **overlays/prod** → **kubectl -k** (`apply patch`): Overrides tag to v2.4.1 and replica count to 6.
3. **kubectl -k** → **Prod Cluster** (`kubectl apply -k`): Applies merged manifests cleanly with zero copy-pasted YAML.

## Small example

```yaml
# overlays/prod/kustomization.yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
  - ../../base
images:
  - name: acme/order-api
    newTag: v2.4.1
replicas:
  - name: order-api
    count: 6
```

**Expected output:** Running `kubectl apply -k overlays/prod` renders valid YAML with 6 replicas and `v2.4.1`, leaving `base/` untouched.

## Hands-on: more code and commands

```bash
kubectl kustomize overlays/prod | less   # preview rendered YAML before applying
kubectl apply -k overlays/prod           # apply directly (built into kubectl)
```

## Real project use

In GitOps with Argo CD, our team uses **Helm** for third-party charts (Prometheus, NGINX, cert-manager) and **Kustomize** for our own Spring Boot microservices.

## Common mistakes

- Duplicating full YAML manifests inside overlays instead of patching only the changed fields.
- Editing rendered output instead of the `base/` or `overlays/` source files.
- Forgetting `configMapGenerator` appends a content hash so pods automatically restart when config changes.

## Interview corner

<details><summary>When should you choose Kustomize vs Helm?</summary>
Use Helm to install and share packaged third-party apps (Redis, Prometheus, Ingress). Use Kustomize for your own apps' dev/stage/prod overlays — it uses plain YAML with zero Go templating.
</details>

<details><summary>How does Kustomize trigger a pod restart when a ConfigMap changes?</summary>
`configMapGenerator` appends a short hash to the ConfigMap name and updates the Deployment reference, causing Kubernetes to roll the pods automatically.
</details>

<details><summary>Can you use Helm and Kustomize together?</summary>
Yes — Kustomize supports `helmCharts` inflation, or Argo CD can apply Kustomize patches on top of a third-party Helm chart.
</details>

## Quick revision

- **Base + Overlays:** Shared manifests live in `base/`; environment tweaks live in `overlays/dev` and `overlays/prod`.
- **Template-free:** Kustomize patches valid YAML directly instead of using `{{ .Values }}` templates.
- **Built into kubectl:** Preview with `kubectl kustomize <dir>` and apply with `kubectl apply -k <dir>`.
- **configMapGenerator:** Appends a content hash to ConfigMap names so config edits trigger a clean rollout.
- **Helm vs Kustomize:** Helm for third-party charts; Kustomize for internal app environment overlays.
