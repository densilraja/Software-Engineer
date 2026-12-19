# Scheduling

> **Level:** Intermediate · The scheduler decides which node runs each pod.

## In one line

The scheduler decides which node runs each pod.

## Real-life analogy

Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly replaces any broken lift.

## Why it exists

- **Without it:** Without **Scheduling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The scheduler decides which node runs each pod.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Filter & score**

1. **Pending pod** → **Scheduler** (`unscheduled pod`): The scheduler watches pods with no nodeName.
2. **Scheduler** → **node-1** (`✗ insufficient cpu`): Requests (2 CPU) don't fit in the unrequested capacity.
3. **Scheduler** → **node-2** (`✗ untolerated taint`): Taint dedicated=db repels pods without a matching toleration.
4. **Scheduler** → **node-3** (`✓ feasible, score 71`): Feasible nodes are scored: spread, balance, image locality, preferred affinity.
5. **Scheduler** → **node-4 (gpu)** (`✓ feasible, score 88`): Anti-affinity prefers a zone without another replica, so node-4 scores higher.
6. **Scheduler** → **API server** (`bind pod → node-4`): The binding is written; kubelet on node-4 starts the pod.

**Nothing fits**

7. **Pending pod** → **Scheduler** (`pod requests 8 CPU`): Bigger request this time.
8. **Scheduler** → **node-4 (gpu)** (`✗ every node filtered`): No node has 8 CPU free.
9. **Pending pod** (`Pending: 0/4 nodes available`): Kubectl describe shows why each node was rejected; Cluster Autoscaler may add a node.

## Small example

```yaml
resources:
  requests: { cpu: 500m, memory: 512Mi }   # used for scheduling (reserved)
  limits:   { cpu: "1", memory: 1Gi }      # enforced at runtime
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Placement controls

```yaml
nodeSelector: { node.kubernetes.io/instance-type: m6i.large }

affinity:
  nodeAffinity:
    requiredDuringSchedulingIgnoredDuringExecution:
      nodeSelectorTerms:
        - matchExpressions: [{ key: topology.kubernetes.io/zone, operator: In, values: [ap-south-1a, ap-south-1b] }]
  podAntiAffinity:            # don't put two replicas on the same node
    preferredDuringSchedulingIgnoredDuringExecution:
      - weight: 100
        podAffinityTerm: { labelSelector: { matchLabels: { app: orders } }, topologyKey: kubernetes.io/hostname }

topologySpreadConstraints:
  - { maxSkew: 1, topologyKey: topology.kubernetes.io/zone, whenUnsatisfiable: DoNotSchedule, labelSelector: { matchLabels: { app: orders } } }
```

### Taints & tolerations

A taint *repels* pods; a toleration lets a pod ignore it.
```bash
kubectl taint nodes gpu-1 gpu=true:NoSchedule
```
```yaml
tolerations: [{ key: gpu, operator: Equal, value: "true", effect: NoSchedule }]
```
Effects: `NoSchedule`, `PreferNoSchedule`, `NoExecute` (also evicts running pods). Tolerations allow but don't attract: combine with node affinity to *dedicate* nodes.

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **Scheduling** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Scheduling** locally.
- Copying a snippet from the internet without checking how **Scheduling** behaves under real production load.

## Interview corner

<details><summary>Pod stuck Pending: how do you debug?</summary>
kubectl describe pod → events say why each node was filtered: insufficient CPU/memory, taints, affinity, PVC zone. Fix requests, add nodes (cluster autoscaler) or adjust constraints.
</details>

<details><summary>Requests vs limits?</summary>
Requests are what the scheduler reserves; limits are hard caps at runtime (CPU throttled, memory OOM-killed).
</details>

<details><summary>Explain Scheduling in simple words.</summary>
The scheduler decides which node runs each pod. Think of it like this: Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly replaces any broken lift.
</details>

## Quick revision

- **What it is:** The scheduler decides which node runs each pod.
- Scheduler only places a pod on a node with enough **unrequested** capacity.
- Over CPU limit → **throttled**. Over memory limit → **OOMKilled**.
- QoS classes: **Guaranteed** (requests = limits), **Burstable**, **BestEffort** (none). BestEffort is evicted first under pressure.
- **Watch out:** Skipping the basics of Scheduling and jumping straight into advanced tuning before measuring.
