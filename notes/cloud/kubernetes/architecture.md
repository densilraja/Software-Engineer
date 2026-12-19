# Cluster Architecture

> **Level:** Beginner · A Kubernetes cluster is a control plane that stores the desired state and keeps reconciling it, plus worker nodes that actually run your containers.

## In one line

A Kubernetes cluster is a control plane that stores the desired state and keeps reconciling it, plus worker nodes that actually run your containers.

## Real-life analogy

Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly replaces any broken lift.

## Why it exists

- **Without it:** Without **Cluster Architecture**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A Kubernetes cluster is a control plane that stores the desired state and keeps reconciling it, plus worker nodes that actually run your containers.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Apply a Deployment**

1. **kubectl** → **API server** (`POST Deployment`): Kubectl sends the object; the API server authenticates, authorizes and validates it.
2. **API server** → **etcd** (`persist`): The desired state is stored in etcd.
3. **Controllers** → **API server** (`watch → create RS + 3 Pods`): Deployment and ReplicaSet controllers see the new object and create Pod objects (no node yet).
4. **Scheduler** → **API server** (`bind pod → node-1`): The scheduler watches unscheduled pods and binds each to a node.
5. **kubelet** → **API server** (`watch: pod for me`): Kubelet on node-1 sees a pod assigned to it.
6. **kubelet** → **containerd** (`CRI: run containers`): Kubelet asks containerd to pull the image and start containers.
7. **containerd** → **Pod** (`Running`): The pod is running and kubelet reports status back.
8. **kube-proxy** → **Pod** (`add to Service routing`): Once Ready, the pod IP joins Service endpoints and kube-proxy routes traffic to it.

**Self-healing**

9. **Pod** (`node crashes`): node-2 has a hardware fault at 9 PM and its order-service pod is gone.
10. **Controllers** → **API server** (`observed 2 < desired 3`): The ReplicaSet controller notices fewer pods than desired…
11. **Controllers** → **API server** (`create replacement pod`): …and creates a new Pod object.
12. **Scheduler** → **API server** (`bind to healthy node`): The scheduler places it on another node; kubelet there starts it.

## Small example

```yaml
spec:      # what you want (desired state) — you write this
  replicas: 3
status:    # what exists (observed state) — controllers write this
  readyReplicas: 2
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **Cluster Architecture** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Cluster Architecture** locally.
- Copying a snippet from the internet without checking how **Cluster Architecture** behaves under real production load.

## Interview corner

<details><summary>What happens if etcd loses quorum?</summary>
The API server can no longer write (and usually not read consistently). Existing pods keep running on nodes, but no scheduling, scaling or self-healing happens until quorum returns.
</details>

<details><summary>How does the scheduler pick a node?</summary>
Filtering removes nodes that can't fit the pod (resources, taints, selectors, affinity); scoring ranks the rest (spread, image locality, balanced usage); the highest score wins and the pod is bound to it.
</details>

<details><summary>Why is everything a "controller"?</summary>
Controllers continuously compare desired state with actual state and act to close the gap. This makes the system self-healing and tolerant of missed events.
</details>

## Quick revision

- **What it is:** A Kubernetes cluster is a control plane that stores the desired state and keeps reconciling it, plus worker nodes that actually run your containers.
- A 3-node control plane across zones gives HA; etcd needs a quorum (2 of 3).
- If the control plane goes down, running pods keep running: you just can't change anything or self-heal.
- **Watch out:** Skipping the basics of Cluster Architecture and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `POST Deployment` and finishes at `bind to healthy node`.

<details><summary>Quick comparison table (extra reference)</summary>

| Component | Job |
|---|---|
| **kube-apiserver** | The front door. Validates and stores every object; all components and `kubectl` talk only to it (REST + watch). |
| **etcd** | Consistent key-value store (Raft). The single source of truth for cluster state. Back it up! |
| **kube-scheduler** | Watches for pods with no node and picks one (filter → score). |
| **kube-controller-manager** | Runs controllers (Deployment, ReplicaSet, Node, Job…): each one a loop: *observe → diff → act*. |
| **cloud-controller-manager** | Talks to the cloud: creates load balancers, attaches disks, labels nodes with zones. |

</details>
