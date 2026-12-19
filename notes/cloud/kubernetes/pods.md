# Pods

> **Level:** Beginner · A Pod is the smallest thing Kubernetes schedules: one or more containers that share a network namespace (same IP, talk over localhost) and can share volumes.

## In one line

A Pod is the smallest thing Kubernetes schedules: one or more containers that share a network namespace (same IP, talk over localhost) and can share volumes.

## Real-life analogy

Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly replaces any broken lift.

## Why it exists

- **Without it:** Without **Pods**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A Pod is the smallest thing Kubernetes schedules: one or more containers that share a network namespace (same IP, talk over localhost) and can share volumes.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Start up**

1. **kubelet** → **init: migrate** (`start init container`): Init containers run first, one at a time, and must exit 0.
2. **init: migrate** → **Database** (`run migrations`): Example: schema migration before the app starts.
3. **kubelet** → **app container** (`start app`): Only after init succeeds do app containers start.
4. **kubelet** → **sidecar** (`start sidecar`): Sidecars run alongside the app for the pod's lifetime.
5. **app container** → **emptyDir /logs** (`write logs`): Containers share volumes…
6. **sidecar** → **emptyDir /logs** (`tail & ship`): …and the same network namespace (localhost).
7. **Service** → **app container** (`Ready → traffic`): When the readiness probe passes, the pod is added to Service endpoints.

**Crash & shutdown**

8. **app container** (`exit 1`): The app crashes (e.g.
9. **kubelet** → **app container** (`restart (back-off 10s, 20s, 40s…)`): RestartPolicy Always restarts it with growing delays → CrashLoopBackOff.
10. **Service** → **app container** (`remove from endpoints`): On deletion the pod is first removed from Services.
11. **kubelet** → **app container** (`preStop + SIGTERM`): PreStop hook, then SIGTERM: finish in-flight requests.
12. **app container** (`SIGKILL after 30s grace`): If still running after terminationGracePeriodSeconds, it's killed.

## Small example

```bash
kubectl get pods -o wide
kubectl describe pod orders-7d9…   # events: scheduling, pulls, probe failures
kubectl logs orders-7d9… -c app --previous
kubectl exec -it orders-7d9… -- sh
kubectl debug -it orders-7d9… --image=busybox --target=app
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### A minimal pod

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

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **Pods** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Pods** locally.
- Copying a snippet from the internet without checking how **Pods** behaves under real production load.

## Interview corner

<details><summary>Why can containers in a pod use localhost?</summary>
They share one network namespace (created by the "pause" container), so they share an IP and port space.
</details>

<details><summary>What does CrashLoopBackOff mean?</summary>
The container keeps exiting and kubelet is waiting longer between restarts. Check logs --previous and describe events: bad config, missing env, failing liveness probe, OOMKilled.
</details>

<details><summary>Why not run several apps in one pod?</summary>
They'd scale, deploy and fail together. Use one main app per pod; extra containers only for tightly coupled helpers.
</details>

## Quick revision

- **What it is:** A Pod is the smallest thing Kubernetes schedules: one or more containers that share a network namespace (same IP, talk over localhost) and can share volumes.
- **Watch out:** Skipping the basics of Pods and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `start init container` and finishes at `SIGKILL after 30s grace`.
- **Remember the analogy:** Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly…
- Practice **Pods** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Pattern | Example |
|---|---|
| **Init container** | Runs to completion *before* app containers: wait for DB, run migrations, fetch config. |
| **Sidecar** | Runs alongside: log shipper, Envoy proxy (service mesh), config reloader. Native sidecars = init containers with `restartPolicy: Always`. |
| **Adapter / Ambassador** | Translate metrics format; proxy to an external service. |

</details>
