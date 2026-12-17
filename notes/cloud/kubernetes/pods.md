# Pods

> A **Pod** is the smallest thing Kubernetes schedules: one or more containers that share a network namespace (same IP, talk over `localhost`) and can share volumes. Pods are **ephemeral** — they're replaced, never repaired.

## A minimal pod
```yaml
apiVersion: v1
kind: Pod
metadata:
  name: orders
  labels: { app: orders }
spec:
  containers:
    - name: app
      image: ghcr.io/acme/orders:1.4.2
      ports: [{ containerPort: 8080 }]
      resources:
        requests: { cpu: 250m, memory: 256Mi }
        limits:   { memory: 512Mi }
```
You rarely create bare pods. A Deployment/StatefulSet/Job creates them so they're recreated on failure.

## Multi-container patterns
| Pattern | Example |
|---|---|
| **Init container** | Runs to completion *before* app containers: wait for DB, run migrations, fetch config. |
| **Sidecar** | Runs alongside: log shipper, Envoy proxy (service mesh), config reloader. Native sidecars = init containers with `restartPolicy: Always`. |
| **Adapter / Ambassador** | Translate metrics format; proxy to an external service. |

## Lifecycle
`Pending` (not scheduled or pulling image) → `Running` → `Succeeded` / `Failed`. Container states: `Waiting` (e.g. `ImagePullBackOff`, `CrashLoopBackOff`), `Running`, `Terminated`.

**restartPolicy**: `Always` (default), `OnFailure`, `Never`. Restarts use exponential back-off (10s, 20s… up to 5 min) → `CrashLoopBackOff`.

## Graceful shutdown
1. Pod marked Terminating; removed from Service endpoints.
2. `preStop` hook runs (e.g. `sleep 5` to let LBs drain).
3. SIGTERM to PID 1 → app should finish in-flight requests.
4. After `terminationGracePeriodSeconds` (30s) → SIGKILL.

## Debugging
```bash
kubectl get pods -o wide
kubectl describe pod orders-7d9…   # events: scheduling, pulls, probe failures
kubectl logs orders-7d9… -c app --previous
kubectl exec -it orders-7d9… -- sh
kubectl debug -it orders-7d9… --image=busybox --target=app
```

## Interview questions
<details><summary>Why can containers in a pod use localhost?</summary>They share one network namespace (created by the "pause" container), so they share an IP and port space.</details>
<details><summary>What does CrashLoopBackOff mean?</summary>The container keeps exiting and kubelet is waiting longer between restarts. Check `logs --previous` and `describe` events: bad config, missing env, failing liveness probe, OOMKilled.</details>
<details><summary>Why not run several apps in one pod?</summary>They'd scale, deploy and fail together. Use one main app per pod; extra containers only for tightly coupled helpers.</details>

## Quick recap
Pod = co-scheduled containers sharing IP and volumes. Ephemeral, created by controllers, shut down with SIGTERM + grace period.
