# Scheduling

> The scheduler decides which node runs each pod. You influence it with **resource requests**, **node selectors / affinity**, **pod (anti-)affinity**, **taints & tolerations** and **topology spread**.

## Requests and limits
```yaml
resources:
  requests: { cpu: 500m, memory: 512Mi }   # used for scheduling (reserved)
  limits:   { cpu: "1", memory: 1Gi }      # enforced at runtime
```
- Scheduler only places a pod on a node with enough **unrequested** capacity.
- Over CPU limit → **throttled**. Over memory limit → **OOMKilled**.
- QoS classes: **Guaranteed** (requests = limits), **Burstable**, **BestEffort** (none). BestEffort is evicted first under pressure.

## Two-phase scheduling
1. **Filter**: enough resources? matches nodeSelector/affinity? tolerates taints? volume zone ok?
2. **Score**: spread, least allocated, image already present, preferred affinity → highest wins → **bind**.
No node passes → pod stays `Pending` with an event like `0/5 nodes are available: 3 Insufficient cpu, 2 node(s) had taint…`.

## Placement controls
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

## Taints & tolerations
A taint *repels* pods; a toleration lets a pod ignore it.
```bash
kubectl taint nodes gpu-1 gpu=true:NoSchedule
```
```yaml
tolerations: [{ key: gpu, operator: Equal, value: "true", effect: NoSchedule }]
```
Effects: `NoSchedule`, `PreferNoSchedule`, `NoExecute` (also evicts running pods). Tolerations allow but don't attract — combine with node affinity to *dedicate* nodes.

## Priority & preemption
`PriorityClass` — high-priority pending pods can evict lower-priority ones.

## Interview questions
<details><summary>Pod stuck Pending — how do you debug?</summary>`kubectl describe pod` → events say why each node was filtered: insufficient CPU/memory, taints, affinity, PVC zone. Fix requests, add nodes (cluster autoscaler) or adjust constraints.</details>
<details><summary>Requests vs limits?</summary>Requests are what the scheduler reserves; limits are hard caps at runtime (CPU throttled, memory OOM-killed).</details>

## Quick recap
Requests drive placement; filter then score; affinity attracts, taints repel, spread constraints balance across zones.
