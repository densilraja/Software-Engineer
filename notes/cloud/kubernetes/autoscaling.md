# Autoscaling (HPA, VPA, Cluster Autoscaler)

> Kubernetes scales at two levels: **pods** (HPA adds replicas, VPA resizes requests) and **nodes** (Cluster Autoscaler / Karpenter add machines when pods can't be scheduled).

## Horizontal Pod Autoscaler
```yaml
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
- Every ~15s: `desired = ceil(current × currentMetric / target)`. 4 pods at 105% CPU with target 70% → ceil(4 × 1.5) = 6.
- CPU % is relative to **requests** — no requests, no HPA.
- Metrics come from **metrics-server** (CPU/memory) or **Prometheus Adapter / KEDA** for custom metrics (RPS, queue length, Kafka lag).
- Scale-down is slowed by a stabilization window to avoid flapping.

## Vertical Pod Autoscaler
Watches actual usage and recommends/sets requests. Modes: `Off` (recommend only — great for right-sizing), `Initial`, `Auto` (evicts pods to resize). Don't use VPA Auto and HPA on the same CPU metric.

## Cluster Autoscaler / Karpenter
- Pod `Pending` due to insufficient resources → add a node to a node group (ASG). Node underused and its pods fit elsewhere → drain and remove.
- **Karpenter** (AWS) picks instance types per pending pods directly, faster and cheaper (spot, consolidation).

## KEDA
Event-driven autoscaling: scale on queue depth, Kafka lag, cron — including **scale to zero**.

## The full chain
Traffic ↑ → CPU ↑ → HPA adds pods → some Pending → Cluster Autoscaler adds node (1–3 min) → pods scheduled → CPU ↓.
Keep some headroom (overprovisioning pods with low priority) when node startup is too slow.

## Interview questions
<details><summary>HPA isn't scaling — why?</summary>No resource requests set, metrics-server missing, already at maxReplicas, metric not above target, or pods Pending because the cluster has no capacity.</details>
<details><summary>HPA vs Cluster Autoscaler?</summary>HPA changes the number of pods; Cluster Autoscaler changes the number of nodes in response to pods that can't be scheduled. They work together.</details>

## Quick recap
HPA = more pods on metrics, VPA = right-size pods, CA/Karpenter = more nodes for Pending pods, KEDA = event-driven and scale to zero.
