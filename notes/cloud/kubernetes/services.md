# Services

> **Level:** Beginner · Pods come and go with new IPs.

## In one line

Pods come and go with new IPs.

## Real-life analogy

Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly replaces any broken lift.

## Why it exists

- **Without it:** Without **Services**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Pods come and go with new IPs.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**ClusterIP call**

1. **checkout pod** → **CoreDNS** (`resolve orders`): Pods resolve the Service name through CoreDNS.
2. **CoreDNS** → **checkout pod** (`10.96.0.15`): The answer is the Service's stable virtual IP.
3. **checkout pod** → **Service orders** (`GET 10.96.0.15:80`): Kube-proxy's iptables/IPVS rules intercept the VIP on the node.
4. **EndpointSlice** → **Service orders** (`[10.0.1.5, 10.0.2.8]`): Only Ready pods matching the selector are endpoints; 10.0.3.4 is excluded.
5. **Service orders** → **pod 10.0.2.8** (`DNAT → :8080`): One Ready pod is chosen per connection.

**External traffic**

6. **Cloud LB** (`internet request`): Type: LoadBalancer → the cloud controller created an NLB.
7. **Cloud LB** → **Service orders** (`NodePort 31080 on any node`): The LB forwards to a NodePort on the nodes.
8. **Service orders** → **pod 10.0.1.5** (`→ Ready pod`): Then the same Service routing applies.
9. **pod 10.0.3.4** (`readiness passes`): When p3 becomes Ready it's added to the EndpointSlice and starts receiving traffic.

## Small example

```yaml
# Minimal example: Services
apiVersion: v1
kind: Service
metadata: { name: orders }
spec:
  selector: { app: orders }
  ports: [{ port: 80, targetPort: 8080 }]
  type: ClusterIP
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **Services** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Services** locally.
- Copying a snippet from the internet without checking how **Services** behaves under real production load.

## Interview corner

<details><summary>ClusterIP vs headless service?</summary>
ClusterIP gives one virtual IP and kube-proxy load-balances. Headless returns every pod IP in DNS, so clients connect to specific pods (e.g. db-0, db-1).
</details>

<details><summary>How does a Service know which pods to use?</summary>
Its label selector. Pods with matching labels and Ready status are added to its EndpointSlices.
</details>

<details><summary>Explain Services in simple words.</summary>
Pods come and go with new IPs. Think of it like this: Think of Kubernetes like a smart building manager who keeps the right number of flats running and instantly replaces any broken lift.
</details>

## Quick revision

- **What it is:** Pods come and go with new IPs.
- Selector typo → Service has no endpoints (`kubectl get endpointslices -l kubernetes.io/service-name=orders`).
- kube-proxy balances per **connection**, not per request: long-lived HTTP/2 or gRPC connections can stick to one pod. Use client-side LB or a mesh.
- `externalTrafficPolicy: Local` preserves client IP but only sends to nodes with pods.
- **Watch out:** Skipping the basics of Services and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Type | Reachable from | How |
|---|---|---|
| **ClusterIP** (default) | Inside cluster | Virtual IP programmed by kube-proxy |
| **NodePort** | `<anyNodeIP>:30000-32767` | ClusterIP + port open on every node |
| **LoadBalancer** | Internet / VPC | NodePort + cloud LB (NLB/ALB) created by cloud controller |
| **ExternalName** | Inside cluster | DNS CNAME to an external host |
| **Headless** (`clusterIP: None`) | Inside cluster | DNS returns pod IPs directly: used by StatefulSets, client-side LB |

</details>
