# Zero-Downtime Deploys & PDB

> **Level:** Intermediate · Stop dropping live user requests during deployments and node drains by combining PodDisruptionBudget, preStop sleep, and graceful shutdown.

## In one line

Stop dropping live user requests during deployments and node drains by combining PodDisruptionBudget, preStop sleep, and graceful shutdown.

## Real-life analogy

Before closing a checkout counter at a supermarket, the cashier flips the 'Lane Closed' sign, waits 5 seconds for people walking over to go to another lane, finishes billing the current cart, and only then logs off.

## Why it exists

- **Without it:** During every rolling deploy or AWS node upgrade, kube-proxy still sends traffic to a dying pod for 1–2 seconds, causing random 502 Bad Gateway errors for customers.
- **With it:** In-flight orders finish cleanly, traffic drains to healthy pods first, and deployments cause zero 502 errors.

## How it works

Each numbered step below matches one move in the animation above.

1. **PDB Guard** → **order-api (new)** (`new pod Ready`): New replica passes readiness probe before old pod is touched.
2. **Ingress / ALB** → **order-api (old)** (`remove IP + preStop`): Pod marked Terminating; preStop sleeps 10s while ALB drains traffic.
3. **order-api (old)** (`SIGTERM → finish order`): Spring Boot finishes the in-flight UPI checkout and exits 0.
4. **Ingress / ALB** → **order-api (new)** (`100% traffic`): All live shoppers land on the new pod with zero dropped requests.

## Small example

```yaml
# 1. Keep at least 2 pods alive during node drains
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata: { name: order-api-pdb }
spec:
  minAvailable: 2
  selector:
    matchLabels: { app: order-api }
---
# 2. In Deployment container spec: pause 10s before SIGTERM
lifecycle:
  preStop:
    exec: { command: ["sh", "-c", "sleep 10"] }
terminationGracePeriodSeconds: 45
```

**Expected output:** When a pod terminates, kube-proxy removes its IP while `preStop` sleeps 10s, then Spring Boot (`server.shutdown=graceful`) finishes active HTTP calls cleanly.

## Hands-on: more code and commands

```yaml
# Spring Boot application.yml
server:
  shutdown: graceful
spring:
  lifecycle:
    timeout-per-shutdown-phase: 30s
```

## Real project use

Our checkout service deploys 8 times a day during peak lunch hours. Combining `preStop: sleep 10`, `server.shutdown=graceful`, and `PDB minAvailable: 2` dropped deploy-time 502 errors to zero.

## Common mistakes

- Sending `SIGTERM` immediately without a `preStop` sleep — kube-proxy and ALB take a few seconds to stop routing to the terminating pod.
- Setting `PDB minAvailable: 100%` or equal to `replicas` — this blocks cluster node drains forever!
- Leaving `terminationGracePeriodSeconds` shorter than `preStop` + Spring graceful shutdown timeout.
- Running only 1 replica and expecting zero-downtime deploys.

## Interview corner

<details><summary>Why do you still get 502 errors during rolling updates even with readiness probes?</summary>
Pod deletion runs endpoint removal and `SIGTERM` in parallel. A 5–10s `preStop` sleep gives kube-proxy and load balancers time to stop sending new requests before the app closes its port.
</details>

<details><summary>What does a PodDisruptionBudget protect against?</summary>
Voluntary disruptions like node drains, cluster upgrades, and Karpenter consolidation. It does not stop involuntary crashes or hardware failures.
</details>

<details><summary>What happens if `terminationGracePeriodSeconds` expires while a request is still running?</summary>
Kubernetes sends `SIGKILL` (kill -9), terminating the process immediately and dropping the request.
</details>

## Quick revision

- **PodDisruptionBudget (PDB):** Guarantees `minAvailable` or `maxUnavailable` pods stay up during node drains.
- **preStop sleep:** A 5–10s pause lets kube-proxy and ALBs remove the pod IP before the app stops listening.
- **Graceful shutdown:** `server.shutdown=graceful` in Spring Boot finishes in-flight requests on `SIGTERM`.
- **Grace period math:** Set `terminationGracePeriodSeconds` greater than `preStop` + app shutdown timeout.
- **Topology spread:** Spread replicas across availability zones so one AZ outage never kills all pods.
