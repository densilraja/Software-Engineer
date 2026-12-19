# Troubleshooting Pods & Clusters

> **Level:** Intermediate · A repeatable 4-command checklist to diagnose CrashLoopBackOff, OOMKilled, ImagePullBackOff, Pending pods and broken DNS in minutes.

## In one line

A repeatable 4-command checklist to diagnose CrashLoopBackOff, OOMKilled, ImagePullBackOff, Pending pods and broken DNS in minutes.

## Real-life analogy

When your scooter refuses to start, you check fuel, spark, and battery in order instead of guessing. In Kubernetes, you check `get pods`, `describe`, `logs --previous`, and `events` in order.

## Why it exists

- **Without it:** You randomly restart pods during a dinner-rush outage without knowing whether the image tag is wrong, RAM ran out, or a DB secret is missing.
- **With it:** You pinpoint the exact root cause in under two minutes and fix it permanently.

## How it works

Each numbered step below matches one move in the animation above.

1. **On-call** → **API Server** (`get pods`): Pod shows CrashLoopBackOff with 5 restarts.
2. **On-call** → **API Server** (`describe pod`): Last State says Reason: OOMKilled, Exit Code 137.
3. **On-call** → **order-api** (`logs --previous`): Confirms memory spike during bulk menu JSON export.
4. **On-call** → **Deployment** (`bump to 1Gi`): Update memory limit and MaxRAMPercentage; pod stays Running.

## Small example

```bash
# 1. Spot the failing pod status (CrashLoopBackOff / OOMKilled / Pending)
kubectl get pods -n orders
# 2. Read the Events table at the bottom (scheduling, pull, probe errors)
kubectl describe pod order-api-7d8f -n orders
# 3. Read logs from the CRASHED container (--previous is the key flag!)
kubectl logs order-api-7d8f -n orders --previous --tail=80
# 4. Attach a debug container if the image has no shell (distroless)
kubectl debug -it order-api-7d8f -n orders --image=nicolaka/netshoot
```

**Expected output:** `describe` shows `Last State: Terminated, Reason: OOMKilled (Exit Code 137)` so you immediately know the JVM exceeded its memory limit.

## Hands-on: more code and commands

| Pod State | What it means | First check |
|---|---|---|
| `Pending` | Scheduler cannot place the pod | `describe`: not enough CPU/RAM, PVC unbound, or taint |
| `ImagePullBackOff` | Registry rejected or tag missing | Wrong image tag or missing `imagePullSecrets` |
| `CrashLoopBackOff` | Container starts and exits non-zero | `kubectl logs --previous` (missing env var / bad DB URL) |
| `OOMKilled` (137) | Exceeded `resources.limits.memory` | Raise limit or tune `-XX:MaxRAMPercentage=75` |
| `CreateContainerConfigError` | Missing ConfigMap or Secret key | Verify Secret name and namespace |

## Real project use

During a Friday release on a food delivery app, `order-api` enters `CrashLoopBackOff`. Running `kubectl logs --previous` reveals `Missing env RAZORPAY_KEY`, letting the on-call fix the Secret in 90 seconds.

## Common mistakes

- Running `kubectl logs` without `--previous` on a crashing pod and seeing an empty output.
- Setting JVM `-Xmx` higher than the container's `limits.memory`, causing sudden exit code 137 (`OOMKilled`).
- Forgetting `-n <namespace>` and wondering why `kubectl get pods` shows nothing.
- Debugging by deleting pods repeatedly instead of reading `kubectl describe` events.

## Interview corner

<details><summary>What does Exit Code 137 mean in Kubernetes?</summary>
128 + 9 (SIGKILL). Almost always means the Linux OOM killer terminated the container because it crossed `limits.memory`.
</details>

<details><summary>How do you debug a distroless container that has no bash or curl?</summary>
Run `kubectl debug -it <pod> --image=nicolaka/netshoot --target=<container>` to attach an ephemeral debug container sharing the same network namespace.
</details>

<details><summary>Why would a pod stay stuck in Pending?</summary>
The scheduler found no node matching its CPU/memory requests, nodeSelector/affinity, taints/tolerations, or its PersistentVolumeClaim is still unbound.
</details>

## Quick revision

- **Exit Code 137:** Container killed by Linux OOM killer (`OOMKilled`) for crossing `limits.memory`.
- **--previous flag:** `kubectl logs <pod> --previous` reads logs from the container that just crashed.
- **Pending pod:** Check `kubectl describe pod` Events for insufficient CPU/RAM, taints, or unbound PVC.
- **kubectl debug:** Attaches an ephemeral toolbox container to inspect distroless pods without shells.
- **CoreDNS check:** Run `nslookup kubernetes.default` inside a debug pod to verify cluster DNS.
