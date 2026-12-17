# Cluster Architecture

> A Kubernetes cluster is a **control plane** that stores the desired state and keeps reconciling it, plus **worker nodes** that actually run your containers. Everything talks through the **API server**.

## Control plane
| Component | Job |
|---|---|
| **kube-apiserver** | The front door. Validates and stores every object; all components and `kubectl` talk only to it (REST + watch). |
| **etcd** | Consistent key-value store (Raft). The single source of truth for cluster state. Back it up! |
| **kube-scheduler** | Watches for pods with no node and picks one (filter → score). |
| **kube-controller-manager** | Runs controllers (Deployment, ReplicaSet, Node, Job…) — each one a loop: *observe → diff → act*. |
| **cloud-controller-manager** | Talks to the cloud: creates load balancers, attaches disks, labels nodes with zones. |

## Worker node
| Component | Job |
|---|---|
| **kubelet** | Agent on each node. Watches pods assigned to it, asks the runtime to start containers, reports status, runs probes. |
| **Container runtime** | containerd / CRI-O via the CRI interface. Pulls images, runs containers. |
| **kube-proxy** | Programs iptables/IPVS (or eBPF via Cilium) so Service IPs reach pods. |
| **CNI plugin** | Gives every pod its own IP and routes between nodes (Calico, Cilium, AWS VPC CNI). |

## What happens on `kubectl apply -f deploy.yaml`
1. kubectl sends the object to the **API server** (authn → authz/RBAC → admission → validation).
2. API server writes it to **etcd**.
3. The **Deployment controller** sees it and creates a ReplicaSet; the **ReplicaSet controller** creates Pod objects.
4. The **scheduler** sees unscheduled pods and binds each to a node.
5. The **kubelet** on that node sees the pod, pulls the image via the runtime, starts containers, and reports `Running`.
6. Endpoints controller adds ready pod IPs to the Service; kube-proxy updates routing.

Nobody calls anybody directly — every component **watches** the API server and reacts. This is the *level-triggered reconciliation* model: if something fails, the loop simply tries again.

## Declarative model
```yaml
spec:      # what you want (desired state) — you write this
  replicas: 3
status:    # what exists (observed state) — controllers write this
  readyReplicas: 2
```

## Managed Kubernetes
EKS, GKE and AKS run the control plane for you (HA etcd, upgrades). You manage node groups (or use Fargate/Autopilot) and your workloads.

## Real-world view
- A 3-node control plane across zones gives HA; etcd needs a quorum (2 of 3).
- If the control plane goes down, running pods keep running — you just can't change anything or self-heal.

## Interview questions
<details><summary>What happens if etcd loses quorum?</summary>The API server can no longer write (and usually not read consistently). Existing pods keep running on nodes, but no scheduling, scaling or self-healing happens until quorum returns.</details>
<details><summary>How does the scheduler pick a node?</summary>Filtering removes nodes that can't fit the pod (resources, taints, selectors, affinity); scoring ranks the rest (spread, image locality, balanced usage); the highest score wins and the pod is bound to it.</details>
<details><summary>Why is everything a "controller"?</summary>Controllers continuously compare desired state with actual state and act to close the gap. This makes the system self-healing and tolerant of missed events.</details>

## Quick recap
API server is the hub, etcd is the memory, scheduler places, controllers reconcile, kubelet runs. Everything is declarative and watch-driven.
