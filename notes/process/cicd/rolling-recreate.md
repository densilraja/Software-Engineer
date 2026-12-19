# Rolling & Recreate Deploys

> **Level:** Intermediate · Recreate stops all old instances and then starts new ones (simple, but downtime).

## In one line

Recreate stops all old instances and then starts new ones (simple, but downtime).

## Real-life analogy

Think of it like opening a brand-new flyover next to the old road. First you send 5% of cars across to check for potholes; once it looks safe, you move everyone over.

## Why it exists

- **Without it:** Without **Rolling & Recreate Deploys**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Recreate stops all old instances and then starts new ones (simple, but downtime).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Rolling**

1. **Deployment** → **pod v2 #1** (`create 1 surge pod (4 total)`): MaxSurge 1 lets one extra pod exist; maxUnavailable 0 keeps all 3 old ones serving.
2. **Service / LB** → **pod v2 #1** (`readiness probe passes → add`): Traffic reaches v2 only once it's ready.
3. **Deployment** → **pod v1 #1** (`terminate v1 #1 (graceful)`): SIGTERM → stop accepting, finish in-flight requests.
4. **Deployment** → **pod v2 #2** (`next surge pod`): Repeat one at a time.
5. **Deployment** → **pod v1 #2** (`terminate v1 #2`): Old and new versions serve together: changes must be backward compatible.
6. **Deployment** → **pod v2 #3** (`last v2 pod`): Final step.
7. **Deployment** → **pod v1 #3** (`terminate v1 #3`): Rollout complete with no downtime.

**Bad version**

8. **Deployment** → **pod v2 #1** (`create v2 pod`): A broken image.
9. **pod v2 #1** (`readiness fails`): The pod never becomes ready.
10. **Deployment** (`rollout stalls`): Because maxUnavailable is 0, all v1 pods keep serving.
11. **Deployment** → **pod v1 #1** (`rollout undo → v1`): Users never noticed.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Recreate

```text
v1 v1 v1  →  (all stopped)  →  v2 v2 v2
```
Use when versions can't run side by side (incompatible schema migration, singleton jobs) and brief downtime is acceptable.

### Rolling update

```text
v1 v1 v1 v1
v2 v1 v1 v1   ← new pod ready (readiness probe) → old pod drained
v2 v2 v1 v1
v2 v2 v2 v1
v2 v2 v2 v2
```
Kubernetes:
```bash
kubectl rollout status deploy/orders
kubectl rollout undo deploy/orders      # back to previous ReplicaSet
```

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- Skipping the basics of **Rolling & Recreate Deploys** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Rolling & Recreate Deploys** locally.
- Copying a snippet from the internet without checking how **Rolling & Recreate Deploys** behaves under real production load.

## Interview corner

<details><summary>What do maxSurge and maxUnavailable control?</summary>
How many extra pods may be created above the desired count and how many may be unavailable during a rolling update.
</details>

<details><summary>Why must changes be backward compatible during a rolling update?</summary>
Old and new versions serve traffic and share the database at the same time.
</details>

<details><summary>What is expand/contract?</summary>
A migration approach: first add new structures compatible with old code, migrate, then remove old structures in a later release.
</details>

## Quick revision

- **What it is:** Recreate stops all old instances and then starts new ones (simple, but downtime).
- Recreate = downtime; rolling = gradual replacement.
- Readiness probes + graceful shutdown + compatible changes.
- Tune maxSurge/maxUnavailable; rollout undo to roll back.
- **Readiness probes**: only ready pods receive traffic.

<details><summary>Quick comparison table (extra reference)</summary>

| Strategy | Downtime | Extra capacity | Rollback speed | Mixed versions |
|---|---|---|---|---|
| Recreate | Yes | None | Slow (redeploy) | No |
| Rolling | No | Small (surge) | Medium (roll back) | Yes, during rollout |
| Blue-green | No | 2× | Instant | No (switch at once) |
| Canary | No | Small | Fast | Yes, controlled % |

</details>
