# Kubernetes

> **Goal:** understand the architecture and the reconciliation loop, write manifests for a real service, and debug the common failures.

## 1. Why Kubernetes
Runs containers across a cluster of machines and keeps them in the **desired state** you declare: scheduling, self-healing, scaling, service discovery, rolling updates, config and secrets. You say *what* you want; controllers continuously make reality match.

## 2. Architecture
### Control plane
| Component | Job |
|---|---|
| **kube-apiserver** | Front door for everything (kubectl, controllers, kubelets). Authn, authz (RBAC), admission, validation |
| **etcd** | Consistent key-value store (Raft) holding all cluster state. Back it up! |
| **kube-scheduler** | Assigns pending pods to nodes: filter (resources, taints, affinity) then score |
| **kube-controller-manager** | Runs controllers (Deployment, ReplicaSet, Node, Job…) that reconcile desired vs actual state |
| **cloud-controller-manager** | Integrates with the cloud (load balancers, volumes, nodes) |

### Worker node
| Component | Job |
|---|---|
| **kubelet** | Agent that makes sure the pods assigned to its node are running and healthy |
| **Container runtime** | containerd / CRI-O pulls images and runs containers |
| **kube-proxy** | Programs iptables/IPVS rules so Service IPs load-balance to pod IPs (or replaced by Cilium eBPF) |
| **CNI plugin** | Pod networking (Calico, Cilium, AWS VPC CNI) |

Everything talks to the API server; components **watch** it for changes. That's the whole design.

## 3. Core objects
| Object | Purpose |
|---|---|
| **Pod** | Smallest unit: one or more containers sharing network (same IP) and volumes. Ephemeral |
| **ReplicaSet** | Keeps N identical pods running |
| **Deployment** | Manages ReplicaSets: rolling updates and rollbacks for stateless apps |
| **StatefulSet** | Stable identity (`db-0`, `db-1`) and per-pod storage; databases, Kafka |
| **DaemonSet** | One pod per node: log agents, node exporters, CNI |
| **Job / CronJob** | Run to completion / on a schedule |
| **Service** | Stable virtual IP + DNS name in front of pods selected by labels |
| **Ingress** / Gateway API | HTTP routing (host/path), TLS from outside into Services |
| **ConfigMap / Secret** | Configuration and sensitive data (Secrets are only base64 by default; enable encryption at rest or use an external secrets manager) |
| **PersistentVolume / PVC / StorageClass** | Durable storage requested by pods and provisioned dynamically |
| **Namespace** | Logical isolation, quotas, RBAC scope |
| **HPA / VPA** | Scale replicas / resize requests automatically |

### Service types
`ClusterIP` (internal, default) · `NodePort` (port on every node) · `LoadBalancer` (cloud LB) · `ExternalName` (DNS alias). Headless service (`clusterIP: None`) gives per-pod DNS for StatefulSets.

## 4. A real deployment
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

### Probes
- **readiness:** is it ready for traffic? Failing removes the pod from Service endpoints.
- **liveness:** is it alive? Failing restarts the container.
- **startup:** gives slow-starting apps time before liveness kicks in.

### QoS classes
`Guaranteed` (requests = limits), `Burstable`, `BestEffort` (no requests). Under memory pressure, BestEffort pods are evicted first.

## 5. kubectl essentials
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

## 6. Debugging common failures
| Status | Typical cause | Check |
|---|---|---|
| `Pending` | No node has enough CPU/memory, taints, PVC not bound | `describe pod` events |
| `ImagePullBackOff` | Wrong image/tag, missing registry credentials | image name, `imagePullSecrets` |
| `CrashLoopBackOff` | App exits on start: bad config, missing env, failing liveness probe | `logs --previous` |
| `OOMKilled` | Memory limit exceeded | raise limit or fix leak; JVM `MaxRAMPercentage` |
| Running but no traffic | Readiness failing or Service selector/labels mismatch | `get endpoints orders` |

## 7. Scheduling controls
`nodeSelector`, node **affinity/anti-affinity** (spread replicas across zones), **taints and tolerations** (dedicated nodes), `topologySpreadConstraints`, `PodDisruptionBudget` (keep N pods during node drains), priority classes.

## 8. Security
RBAC (Role/ClusterRole + bindings, least privilege), ServiceAccounts per app, NetworkPolicies (default deny), Pod Security Standards (no root, no privileged), image scanning and signing, secrets from Vault/AWS Secrets Manager via External Secrets.

## 9. Ecosystem
**Helm** (packaged, templated charts) · **Kustomize** (overlays per environment) · **Argo CD / Flux** (GitOps) · **Istio/Linkerd** (service mesh) · **cert-manager** (TLS) · **Karpenter / Cluster Autoscaler** (add nodes) · **Prometheus + Grafana** (monitoring) · managed offerings: EKS, GKE, AKS.

## 10. Real-world workflow (matches the animation)
`kubectl apply` → API server validates and stores the Deployment in etcd → Deployment controller creates a ReplicaSet → ReplicaSet creates pods → scheduler binds them to nodes → kubelet pulls images and starts containers → readiness passes → Service endpoints updated → Ingress routes user traffic to the Service, kube-proxy balances across pods. When a pod dies it's recreated; when CPU rises, HPA raises replicas; a new image triggers a rolling update that can be undone.

## 11. Interview questions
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
<details><summary>How do you do zero-downtime deploys?</summary>
Rolling update with maxUnavailable 0, correct readiness probes, graceful shutdown (preStop + SIGTERM handling), a PodDisruptionBudget and backward-compatible DB changes.
</details>

## Resources
- kubernetes.io/docs, *Kubernetes Up & Running*, killercoda.com labs, CKAD/CKA curricula
