# Autoscaling (HPA, VPA, Cluster Autoscaler)

> **Level:** Advanced · Kubernetes scales at two levels: pods (HPA adds replicas, VPA resizes requests) and nodes (Cluster Autoscaler / Karpenter add machines when pods can't be scheduled).

## In one line

Kubernetes scales at two levels: pods (HPA adds replicas, VPA resizes requests) and nodes (Cluster Autoscaler / Karpenter add machines when pods can't be scheduled).

## Real-life analogy

Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly replaces any broken lift.

## Why it exists

- **Without it:** Without **Autoscaling (HPA, VPA, Cluster Autoscaler)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Kubernetes scales at two levels: pods (HPA adds replicas, VPA resizes requests) and nodes (Cluster Autoscaler / Karpenter add machines when pods can't be scheduled).

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Traffic ×3** → **orders pods** (`load ↓`): Traffic drops.
2. **HPA** → **Deployment** (`6 → 3 after 5 min window`): Scale-down waits for the stabilization window to avoid flapping.
3. **Cluster Autoscaler** → **new node** (`underused → drain & remove`): Nodes whose pods fit elsewhere are drained (respecting PDBs) and terminated.
4. **Traffic ×3** → **orders pods** (`load ↑`): A traffic spike raises CPU usage.
5. **orders pods** → **metrics-server** (`usage samples`): Kubelet → metrics-server: average CPU is 105% of requests.
6. **metrics-server** → **HPA** (`105% vs 70%`): Desired = ceil(4 × 105/70) = 6

## Small example

```yaml
# Minimal example: Autoscaling (HPA, VPA, Cluster Autoscaler)
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: orders }
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: orders }
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource: { name: cpu, target: { type: Utilization, averageUtilization: 70 } }
  behavior:
    scaleDown: { stabilizationWindowSeconds: 300 }
```

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Scale-down is slowed by a stabilization window to avoid flapping.
- Skipping the basics of **Autoscaling (HPA, VPA, Cluster Autoscaler)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Autoscaling (HPA, VPA, Cluster Autoscaler)** locally.

## Interview corner

<details><summary>HPA isn't scaling — why?</summary>
No resource requests set, metrics-server missing, already at maxReplicas, metric not above target, or pods Pending because the cluster has no capacity.
</details>

<details><summary>HPA vs Cluster Autoscaler?</summary>
HPA changes the number of pods; Cluster Autoscaler changes the number of nodes in response to pods that can't be scheduled. They work together.
</details>

<details><summary>Explain Autoscaling (HPA, VPA, Cluster Autoscaler) in simple words.</summary>
Kubernetes scales at two levels: pods (HPA adds replicas, VPA resizes requests) and nodes (Cluster Autoscaler / Karpenter add machines when pods can't be scheduled).
</details>

## Quick revision

- **What it is:** Kubernetes scales at two levels: pods (HPA adds replicas, VPA resizes requests) and nodes (Cluster Autoscaler / Karpenter add machines when pods can't be scheduled).
- Every ~15s: `desired = ceil(current × currentMetric / target)`. 4 pods at 105% CPU with target 70% → ceil(4 × 1.5) = 6.
- CPU % is relative to **requests** — no requests, no HPA.
- Metrics come from **metrics-server** (CPU/memory) or **Prometheus Adapter / KEDA** for custom metrics (RPS, queue length, Kafka lag).
- Scale-down is slowed by a stabilization window to avoid flapping.
