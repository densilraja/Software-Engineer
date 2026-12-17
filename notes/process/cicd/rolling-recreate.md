# Rolling & Recreate Deployments

> **Recreate** stops all old instances and then starts new ones (simple, but downtime). **Rolling update** replaces instances a few at a time while the service keeps serving, the default in Kubernetes and ECS.

## Recreate
```text
v1 v1 v1  →  (all stopped)  →  v2 v2 v2
```
Use when versions can't run side by side (incompatible schema migration, singleton jobs) and brief downtime is acceptable.

## Rolling update
```text
v1 v1 v1 v1
v2 v1 v1 v1   ← new pod ready (readiness probe) → old pod drained
v2 v2 v1 v1
v2 v2 v2 v1
v2 v2 v2 v2
```
Kubernetes:
```yaml
spec:
  replicas: 4
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1          # up to 5 pods during rollout
      maxUnavailable: 0    # never below 4 ready pods
  minReadySeconds: 10
```
```bash
kubectl rollout status deploy/orders
kubectl rollout undo deploy/orders      # back to previous ReplicaSet
```

## Requirements for zero downtime
- **Readiness probes**: only ready pods receive traffic.
- **Graceful shutdown**: handle SIGTERM, finish in-flight requests (`server.shutdown=graceful`), preStop sleep so LBs deregister first.
- **Backward-compatible changes**: v1 and v2 run together, so APIs, messages and DB schema must work with both → **expand/contract** migrations:
  1. Expand: add new column (nullable), deploy code writing both.
  2. Migrate data.
  3. Contract: remove old column after all instances use the new one.
- Enough capacity for surge pods.

## Comparison
| Strategy | Downtime | Extra capacity | Rollback speed | Mixed versions |
|---|---|---|---|---|
| Recreate | Yes | None | Slow (redeploy) | No |
| Rolling | No | Small (surge) | Medium (roll back) | Yes, during rollout |
| Blue-green | No | 2× | Instant | No (switch at once) |
| Canary | No | Small | Fast | Yes, controlled % |

## Interview questions
<details><summary>What do maxSurge and maxUnavailable control?</summary>How many extra pods may be created above the desired count and how many may be unavailable during a rolling update.</details>
<details><summary>Why must changes be backward compatible during a rolling update?</summary>Old and new versions serve traffic and share the database at the same time.</details>
<details><summary>What is expand/contract?</summary>A migration approach: first add new structures compatible with old code, migrate, then remove old structures in a later release.</details>

## Quick recap
- Recreate = downtime; rolling = gradual replacement.
- Readiness probes + graceful shutdown + compatible changes.
- Tune maxSurge/maxUnavailable; rollout undo to roll back.
