# Deployments & ReplicaSets

> **Level:** Beginner · A Deployment declares "run N copies of this pod template".

## In one line

A Deployment declares "run N copies of this pod template".

## Real-life analogy

Think of it like opening a brand-new flyover next to the old road. First you send 5% of cars across to check for potholes; once it looks safe, you move everyone over.

## Why it exists

- **Without it:** Without **Deployments & ReplicaSets**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A Deployment declares "run N copies of this pod template".

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Rolling update**

1. **Deployment** (`image: 1.4 → 1.5`): Changing the pod template starts a rollout.
2. **Deployment** → **ReplicaSet v2** (`create RS v2 (0 → 1)`): A new ReplicaSet is created for the new template hash.
3. **ReplicaSet v2** → **pod v2-a** (`start v2-a`): MaxSurge 1: 4 pods for a moment.
4. **Service** → **pod v2-a** (`Ready → receives traffic`): Readiness probe passes; traffic now goes to both versions.
5. **ReplicaSet v1** → **pod v1-a** (`scale v1 3 → 2`): Only then is an old pod removed (maxUnavailable 0).
6. **ReplicaSet v2** → **pod v2-b** (`v2-b Ready, v1-b removed`): Repeat…
7. **ReplicaSet v2** → **pod v2-c** (`v2-c Ready, v1-c removed`): …until v2 has 3 pods and v1 has 0.

**Bad release & rollback**

8. **ReplicaSet v2** → **pod v2-a** (`start v2-a`): New version starts…
9. **pod v2-a** (`readiness fails`): …but never becomes Ready.
10. **Service** → **pod v1-b** (`still serving v1`): Users are not affected thanks to readiness gating.
11. **Deployment** → **ReplicaSet v1** (`rollout undo → v1 back to 3`): Kubectl rollout undo scales the old ReplicaSet back up and v2 down.

## Small example

```bash
kubectl set image deploy/orders app=ghcr.io/acme/orders:1.5.0
kubectl rollout status deploy/orders
kubectl rollout history deploy/orders
kubectl rollout undo deploy/orders --to-revision=3
kubectl scale deploy/orders --replicas=5
kubectl rollout restart deploy/orders   # re-create pods (e.g. after secret change)
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Example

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

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Use a `PodDisruptionBudget` so node drains don't take down too many replicas.
- Skipping the basics of **Deployments & ReplicaSets** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Deployments & ReplicaSets** locally.

## Interview corner

<details><summary>Why does a Deployment need ReplicaSets?</summary>
Each ReplicaSet holds one template version. Keeping old ones (scaled to 0) is what makes rollout progress tracking and instant rollback possible.
</details>

<details><summary>How do you get zero-downtime deploys?</summary>
RollingUpdate with maxUnavailable 0, correct readiness probes, graceful SIGTERM handling and a preStop delay, plus enough replicas and a PDB.
</details>

<details><summary>Explain Deployments & ReplicaSets in simple words.</summary>
A Deployment declares "run N copies of this pod template". Think of it like this: Think of it like opening a brand-new flyover next to the old road.
</details>

## Quick revision

- **What it is:** A Deployment declares "run N copies of this pod template".
- Always set a readiness probe, otherwise "Running" pods get traffic before the app is ready.
- Use a `PodDisruptionBudget` so node drains don't take down too many replicas.
- In GitOps, you change the image tag in Git; Argo CD applies the Deployment.
- **Watch out:** Use a PodDisruptionBudget so node drains don't take down too many replicas.
