# Ingress & Gateway API

> **Level:** Intermediate · A LoadBalancer Service per app is expensive.

## In one line

A LoadBalancer Service per app is expensive.

## Real-life analogy

Think of it like a gated apartment colony with a public lobby (public subnet) for visitors, private flats behind a second gate, and a security guard checking every entry.

## Why it exists

- **Without it:** Without **Ingress & Gateway API**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A LoadBalancer Service per app is expensive.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Route by path**

1. **Ingress rules** → **Ingress controller** (`watch Ingress objects`): The controller turns Ingress objects into proxy config.
2. **Browser** → **Cloud LB** (`GET /api/orders/42`): DNS points shop.example.com at the cloud LB.
3. **Cloud LB** → **Ingress controller** (`forward :443`): The LB sends traffic to the ingress controller pods.
4. **Secret shop-tls** → **Ingress controller** (`TLS cert`): TLS terminates here using the certificate Secret.
5. **Ingress controller** → **Service orders** (`prefix /api/orders`): Path matches → orders Service → a Ready pod.
6. **Ingress controller** → **Service web** (`everything else /`): Other paths fall through to the web frontend.

**Route by host**

7. **Browser** → **Cloud LB** (`GET admin.example.com`): Same LB, different Host header.
8. **Cloud LB** → **Ingress controller** (`forward`): Forward
9. **Ingress controller** → **Service admin** (`host rule match`): Host-based rules send it to the admin Service.
10. **Ingress controller** (`no rule? → 404 default backend`): Unknown hosts/paths get the default backend.

## Small example

```yaml
# Minimal example: Ingress & Gateway API
kind: HTTPRoute
spec:
  parentRefs: [{ name: public-gw }]
  rules:
    - backendRefs:
        - { name: orders-v1, port: 80, weight: 90 }
        - { name: orders-v2, port: 80, weight: 10 }
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Example

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: shop
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt
spec:
  ingressClassName: nginx
  tls:
    - hosts: [shop.example.com]
      secretName: shop-tls
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /api/orders
            pathType: Prefix
            backend: { service: { name: orders, port: { number: 80 } } }
          - path: /
            pathType: Prefix
            backend: { service: { name: web, port: { number: 80 } } }
```

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **Ingress & Gateway API** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Ingress & Gateway API** locally.
- Copying a snippet from the internet without checking how **Ingress & Gateway API** behaves under real production load.

## Interview corner

<details><summary>Ingress vs LoadBalancer Service?</summary>
A LoadBalancer Service is L4, one cloud LB per service. Ingress is L7 HTTP routing, many services behind one LB, with host/path rules and TLS.
</details>

<details><summary>Does creating an Ingress do anything on its own?</summary>
No. Without an ingress controller watching that ingress class, the object is just stored.
</details>

<details><summary>Explain Ingress & Gateway API in simple words.</summary>
A LoadBalancer Service per app is expensive. Think of it like this: Think of it like a gated apartment colony with a public lobby (public subnet) for visitors, private flats behind a second gate, and a security guard…
</details>

## Quick revision

- **What it is:** A LoadBalancer Service per app is expensive.
- **Watch out:** Skipping the basics of Ingress & Gateway API and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `watch Ingress objects` and finishes at `no rule? → 404 default backend`.
- **Remember the analogy:** Think of it like a gated apartment colony with a public lobby (public subnet) for visitors, private flats behind…
- Practice **Ingress & Gateway API** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Controller | Notes |
|---|---|
| ingress-nginx | Most common; NGINX config generated from Ingress objects |
| AWS LB Controller | Creates an ALB per Ingress (or group), targets pod IPs directly |
| Traefik, HAProxy, Kong | Extra features via CRDs / annotations |

</details>
