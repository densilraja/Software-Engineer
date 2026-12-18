# Kubernetes

> **Level:** Beginner · understand the architecture and the reconciliation loop, write manifests for a real service, and debug the common failures.

## In one line

understand the architecture and the reconciliation loop, write manifests for a real service, and debug the common failures.

## Real-life analogy

If Docker is a single shipping container, Kubernetes is the port captain and cranes. It loads containers onto ships, replaces any container that falls overboard, and adds more ships when Diwali orders surge.

## Why it exists

- **Without it:** Without **Kubernetes**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** understand the architecture and the reconciliation loop, write manifests for a real service, and debug the common failures.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **kubectl** → **kube-apiserver** (`Deployment replicas: 2`): You declare the desired state.
2. **kube-apiserver** → **etcd** (`persist`): Everything is stored in etcd, the only stateful control-plane component.
3. **kube-apiserver** → **Controller mgr** (`watch: new Deployment`): Controllers watch the API server.
4. **Controller mgr** → **kube-apiserver** (`create 2 Pods (unscheduled)`): Pods exist now but have no node yet.
5. **kube-apiserver** → **Scheduler** (`watch: pending pods`): The scheduler filters nodes (resources, taints, affinity) then scores the rest.
6. **Scheduler** → **kube-apiserver** (`bind pod → node-1`): It only writes the decision.

## Small example

```bash
kubectl apply -f k8s/                    # declarative
kubectl get pods -o wide -n prod
kubectl describe pod orders-7d9…         # events: scheduling, image pull, probe failures
kubectl logs -f deploy/orders --previous # logs of the crashed container
kubectl exec -it orders-7d9… -- sh
kubectl port-forward svc/orders 8080:80
kubectl rollout status deploy/orders
kubectl rollout undo deploy/orders
kubectl scale deploy/orders --replicas=5
kubectl top pods
kubectl get events --sort-by=.lastTimestamp
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### 4. A real deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
  labels: { app: orders }
spec:
  replicas: 3
  selector:
    matchLabels: { app: orders }
  strategy:
    type: RollingUpdate
    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }
  template:
    metadata:
      labels: { app: orders }
    spec:
      containers:
        - name: orders
          image: ghcr.io/me/orders:4f2c1e
          ports: [{ containerPort: 8080 }]
          envFrom:
            - configMapRef: { name: orders-config }
            - secretRef: { name: orders-secrets }
          resources:
            requests: { cpu: "250m", memory: "512Mi" }   # used for scheduling
            limits:   { memory: "768Mi" }                # exceed → OOMKilled
          readinessProbe:                                 # gate traffic
            httpGet: { path: /actuator/health/readiness, port: 8080 }
            periodSeconds: 5
          livenessProbe:                                  # restart if hung
            httpGet: { path: /actuator/health/liveness, port: 8080 }
            initialDelaySeconds: 30
---
apiVersion: v1
kind: Service
metadata: { name: orders }
spec:
  selector: { app: orders }
  ports: [{ port: 80, targetPort: 8080 }]
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata: { name: orders }
spec:
  ingressClassName: nginx
  rules:
    - host: api.example.com
      http:
        paths:
          - path: /orders
            pathType: Prefix
            backend: { service: { name: orders, port: { number: 80 } } }
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: orders }
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: orders }
  minReplicas: 3
  maxReplicas: 10
  metrics:
    - type: Resource
      resource: { name: cpu, target: { type: Utilization, averageUtilization: 70 } }
```

#### Probes
- **readiness:** is it ready for traffic? Failing removes the pod from Service endpoints.
- **liveness:** is it alive? Failing restarts the container.
- **startup:** gives slow-starting apps time before liveness kicks in.

#### QoS classes
`Guaranteed` (requests = limits), `Burstable`, `BestEffort` (no requests). Under memory pressure, BestEffort pods are evicted first.

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- **startup:** gives slow-starting apps time before liveness kicks in.
- Skipping the basics of **Kubernetes** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Kubernetes** locally.

## Interview corner

<details><summary>Deployment vs StatefulSet?</summary>
Deployment: interchangeable pods with random names, shared or no storage. StatefulSet: stable names, ordered start/stop, and a dedicated PersistentVolume per pod.
</details>

<details><summary>What happens when you delete a pod managed by a Deployment?</summary>
The ReplicaSet controller notices fewer replicas than desired and creates a new pod, which the scheduler places on a node.
</details>

<details><summary>Requests vs limits?</summary>
Requests are what the scheduler reserves and guarantees. Limits are the hard cap: CPU is throttled, memory over the limit gets the container OOMKilled.
</details>

<details><summary>Liveness vs readiness probe?</summary>
Readiness decides if a pod receives traffic; liveness decides if the container should be restarted. Never make liveness depend on downstream services.
</details>

<details><summary>How does a Service find its pods?</summary>
Through label selectors. The EndpointSlice controller tracks ready pods matching the selector and kube-proxy programs routing to them.
</details>

## Quick revision

- **What it is:** understand the architecture and the reconciliation loop, write manifests for a real service, and debug the common failures.
- **readiness:** is it ready for traffic? Failing removes the pod from Service endpoints.
- **liveness:** is it alive? Failing restarts the container.
- **startup:** gives slow-starting apps time before liveness kicks in.
- kubernetes.io/docs, *Kubernetes Up & Running*, killercoda.com labs, CKAD/CKA curricula

<details><summary>Quick comparison table (extra reference)</summary>

| Component | Job |
|---|---|
| **kube-apiserver** | Front door for everything (kubectl, controllers, kubelets). Authn, authz (RBAC), admission, validation |
| **etcd** | Consistent key-value store (Raft) holding all cluster state. Back it up! |
| **kube-scheduler** | Assigns pending pods to nodes: filter (resources, taints, affinity) then score |
| **kube-controller-manager** | Runs controllers (Deployment, ReplicaSet, Node, Job…) that reconcile desired vs actual state |
| **cloud-controller-manager** | Integrates with the cloud (load balancers, volumes, nodes) |

</details>
