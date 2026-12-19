# Service Mesh

> **Level:** Advanced · A service mesh moves networking concerns (mTLS, retries, timeouts, traffic shifting, telemetry) out of application code into a dedicated infrastructure layer, usually…

## In one line

A service mesh moves networking concerns (mTLS, retries, timeouts, traffic shifting, telemetry) out of application code into a dedicated infrastructure layer, usually…

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **Service Mesh**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A service mesh moves networking concerns (mTLS, retries, timeouts, traffic shifting, telemetry) out of application code into a dedicated infrastructure layer, usually…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**mTLS between services**

1. **Istio control plane** (`push certs + routes`): The control plane gives every sidecar a certificate and routing rules.
2. **order-service** → **Envoy sidecar** (`call payment`): order-service just calls http://payment. It has no TLS code.
3. **Envoy sidecar** → **Envoy sidecar** (`mutual TLS`): The two sidecars prove who they are and encrypt the traffic.
4. **Envoy sidecar** → **payment v1** (`plain HTTP inside pod`): The payment app also needs no TLS code.

**Canary for payment v2**

5. **Istio control plane** (`route 10% to v2`): The team ships a new payment version and sends only 10 percent of real orders to it.
6. **Envoy sidecar** → **payment v2** (`1 in 10 orders`): Ravi's order happens to go to v2.
7. **payment v2** (`503 on 4% of calls`): v2 has a bug with one card type. Only orders routed to v2 are affected.
8. **Envoy sidecar** → **payment v1** (`retry on v1`): The sidecar retries the failed call on v1, so Ravi's payment still goes through.
9. **Istio control plane** (`weights back to 100/0`): The team rolls back with a routing change in seconds. No redeploy, and 90 percent of users never noticed.

## Small example

```yaml
# Minimal example: Service Mesh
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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Architecture

```text
control plane (Istiod / Linkerd control plane): config, certificates, service discovery
data plane: every pod = app container + sidecar proxy
order-pod [app → envoy] ──mTLS──> [envoy → app] payment-pod
```
(Istio ambient mode and Cilium offer sidecar-less variants using per-node proxies / eBPF.)

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- mTLS, traffic shifting, resilience and telemetry without code.
- Skipping the basics of **Service Mesh** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Service Mesh** locally.

## Interview corner

<details><summary>What does the sidecar do?</summary>
It intercepts all inbound/outbound traffic of the pod and applies mTLS, routing, retries, policies and telemetry configured by the control plane.
</details>

<details><summary>Control plane vs data plane?</summary>
The data plane (proxies) handles actual traffic; the control plane configures them and issues certificates.
</details>

<details><summary>Downsides of a service mesh?</summary>
Operational complexity, resource overhead, extra latency, and a steep learning curve.
</details>

## Quick revision

- **What it is:** A service mesh moves networking concerns (mTLS, retries, timeouts, traffic shifting, telemetry) out of application code into a dedicated infrastructure layer, usually…
- Sidecar proxies + control plane.
- mTLS, traffic shifting, resilience and telemetry without code.
- Worth it at scale; libraries suffice for small systems.
- **Watch out:** mTLS, traffic shifting, resilience and telemetry without code.

<details><summary>Quick comparison table (extra reference)</summary>

| Feature | Example |
|---|---|
| **mTLS everywhere** | Automatic certificates, encrypted + authenticated service identity |
| Authorization policies | "only order-service may call payment-service POST /charge" |
| Traffic management | Canary 90/10, header-based routing, mirroring |
| Resilience | Timeouts, retries, circuit breaking (outlier detection) |
| Observability | Golden metrics per route, distributed tracing spans, access logs |
| Fault injection | Inject delays/errors to test resilience |

</details>
