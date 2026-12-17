# Deployments & ReplicaSets

> A **Deployment** declares "run N copies of this pod template". It manages **ReplicaSets** (one per template version), which manage **Pods**. Changing the template triggers a **rolling update**; old ReplicaSets enable **rollback**.

## Example
```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: orders }
spec:
  replicas: 3
  selector: { matchLabels: { app: orders } }
  strategy:
    type: RollingUpdate
    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }
  template:
    metadata: { labels: { app: orders } }
    spec:
      containers:
        - name: app
          image: ghcr.io/acme/orders:1.4.2
          readinessProbe: { httpGet: { path: /actuator/health/readiness, port: 8080 } }
```

## Ownership chain
`Deployment orders` → `ReplicaSet orders-7d9f8` (template hash) → `Pod orders-7d9f8-x2k4p`.
Delete a pod → the ReplicaSet notices `2 < 3` and creates a new one. That's self-healing.

## Rolling update
Change the image → new ReplicaSet created.
With `maxSurge: 1, maxUnavailable: 0`:
1. New RS scaled to 1 (4 pods total).
2. When the new pod is **Ready** (readiness probe), old RS scaled to 2.
3. Repeat until new = 3, old = 0.

A pod that never gets Ready stalls the rollout — the old version keeps serving. `progressDeadlineSeconds` marks it failed.

`Recreate` strategy: kill all, then start new (downtime; needed when two versions can't co-exist).

## Commands
```bash
kubectl set image deploy/orders app=ghcr.io/acme/orders:1.5.0
kubectl rollout status deploy/orders
kubectl rollout history deploy/orders
kubectl rollout undo deploy/orders --to-revision=3
kubectl scale deploy/orders --replicas=5
kubectl rollout restart deploy/orders   # re-create pods (e.g. after secret change)
```

## Real-world view
- Always set a readiness probe, otherwise "Running" pods get traffic before the app is ready.
- Use a `PodDisruptionBudget` so node drains don't take down too many replicas.
- In GitOps, you change the image tag in Git; Argo CD applies the Deployment.

## Interview questions
<details><summary>Why does a Deployment need ReplicaSets?</summary>Each ReplicaSet holds one template version. Keeping old ones (scaled to 0) is what makes rollout progress tracking and instant rollback possible.</details>
<details><summary>How do you get zero-downtime deploys?</summary>RollingUpdate with maxUnavailable 0, correct readiness probes, graceful SIGTERM handling and a preStop delay, plus enough replicas and a PDB.</details>

## Quick recap
Deployment → ReplicaSet → Pods. Change the template = rolling update gated by readiness; `rollout undo` = scale an old RS back up.
