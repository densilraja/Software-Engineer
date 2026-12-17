# Service Mesh

> A **service mesh** moves networking concerns (mTLS, retries, timeouts, traffic shifting, telemetry) out of application code into a dedicated infrastructure layer, usually **sidecar proxies** (Envoy) next to every service, managed by a **control plane**.

## Architecture
```text
control plane (Istiod / Linkerd control plane): config, certificates, service discovery
data plane: every pod = app container + sidecar proxy
order-pod [app → envoy] ──mTLS──> [envoy → app] payment-pod
```
(Istio ambient mode and Cilium offer sidecar-less variants using per-node proxies / eBPF.)

## What you get without code changes
| Feature | Example |
|---|---|
| **mTLS everywhere** | Automatic certificates, encrypted + authenticated service identity |
| Authorization policies | "only order-service may call payment-service POST /charge" |
| Traffic management | Canary 90/10, header-based routing, mirroring |
| Resilience | Timeouts, retries, circuit breaking (outlier detection) |
| Observability | Golden metrics per route, distributed tracing spans, access logs |
| Fault injection | Inject delays/errors to test resilience |

## Istio canary example
```yaml
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata: { name: payment }
spec:
  hosts: [payment]
  http:
    - route:
        - destination: { host: payment, subset: v1 }
          weight: 90
        - destination: { host: payment, subset: v2 }
          weight: 10
      timeout: 2s
      retries: { attempts: 2, perTryTimeout: 800ms, retryOn: 5xx,reset }
```

## Library vs mesh
| | Libraries (Resilience4j, Spring Cloud) | Mesh |
|---|---|---|
| Language | Per language | Language-agnostic |
| Upgrades | Redeploy apps | Upgrade proxies/control plane |
| Overhead | In-process | Extra hop + proxy CPU/memory |
| Complexity | In app code | In platform operations |

## When to adopt
Many services, many languages, strict zero-trust/mTLS requirements, need for fine-grained traffic control. For a few Spring services, libraries + an ingress are often enough.

## Interview questions
<details><summary>What does the sidecar do?</summary>It intercepts all inbound/outbound traffic of the pod and applies mTLS, routing, retries, policies and telemetry configured by the control plane.</details>
<details><summary>Control plane vs data plane?</summary>The data plane (proxies) handles actual traffic; the control plane configures them and issues certificates.</details>
<details><summary>Downsides of a service mesh?</summary>Operational complexity, resource overhead, extra latency, and a steep learning curve.</details>

## Quick recap
- Sidecar proxies + control plane.
- mTLS, traffic shifting, resilience and telemetry without code.
- Worth it at scale; libraries suffice for small systems.
