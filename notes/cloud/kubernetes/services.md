# Services

> Pods come and go with new IPs. A **Service** gives a set of pods (picked by **label selector**) one stable virtual IP and DNS name, and load-balances across the ready ones.

## Example
```yaml
apiVersion: v1
kind: Service
metadata: { name: orders }
spec:
  selector: { app: orders }
  ports: [{ port: 80, targetPort: 8080 }]
  type: ClusterIP
```
Other pods call `http://orders` (same namespace) or `orders.shop.svc.cluster.local`.

## Types
| Type | Reachable from | How |
|---|---|---|
| **ClusterIP** (default) | Inside cluster | Virtual IP programmed by kube-proxy |
| **NodePort** | `<anyNodeIP>:30000-32767` | ClusterIP + port open on every node |
| **LoadBalancer** | Internet / VPC | NodePort + cloud LB (NLB/ALB) created by cloud controller |
| **ExternalName** | Inside cluster | DNS CNAME to an external host |
| **Headless** (`clusterIP: None`) | Inside cluster | DNS returns pod IPs directly — used by StatefulSets, client-side LB |

## How traffic flows
1. **EndpointSlice controller** keeps a list of IPs of pods that match the selector *and are Ready*.
2. **kube-proxy** on each node turns `ClusterIP:80` into DNAT rules to those pod IPs (random/round-robin).
3. **CoreDNS** answers `orders` → ClusterIP.

A pod failing readiness is removed from endpoints — no traffic, but not restarted.

## Gotchas
- Selector typo → Service has no endpoints (`kubectl get endpointslices -l kubernetes.io/service-name=orders`).
- kube-proxy balances per **connection**, not per request — long-lived HTTP/2 or gRPC connections can stick to one pod. Use client-side LB or a mesh.
- `externalTrafficPolicy: Local` preserves client IP but only sends to nodes with pods.

## Interview questions
<details><summary>ClusterIP vs headless service?</summary>ClusterIP gives one virtual IP and kube-proxy load-balances. Headless returns every pod IP in DNS, so clients connect to specific pods (e.g. db-0, db-1).</details>
<details><summary>How does a Service know which pods to use?</summary>Its label selector. Pods with matching labels and Ready status are added to its EndpointSlices.</details>

## Quick recap
Service = stable name + VIP over label-selected Ready pods. ClusterIP inside, NodePort/LoadBalancer outside, headless for direct pod addressing.
