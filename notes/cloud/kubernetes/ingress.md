# Ingress & Gateway API

> A LoadBalancer Service per app is expensive. An **Ingress** lets one external load balancer route HTTP(S) by **host and path** to many Services. An **ingress controller** (NGINX, Traefik, AWS Load Balancer Controller) does the actual work.

## Example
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

## Flow
Client → DNS `shop.example.com` → cloud LB → **ingress controller pods** → match host/path → Service → pod.
TLS is usually terminated at the controller (cert from a Secret, often issued by **cert-manager**).

## Controllers
| Controller | Notes |
|---|---|
| ingress-nginx | Most common; NGINX config generated from Ingress objects |
| AWS LB Controller | Creates an ALB per Ingress (or group), targets pod IPs directly |
| Traefik, HAProxy, Kong | Extra features via CRDs / annotations |

## Gateway API (the successor)
Splits roles: **GatewayClass** (infra provider) → **Gateway** (listeners, owned by platform team) → **HTTPRoute** (owned by app teams). Supports header matching, traffic splitting (canary weights), gRPC/TCP routes without annotations.
```yaml
kind: HTTPRoute
spec:
  parentRefs: [{ name: public-gw }]
  rules:
    - backendRefs:
        - { name: orders-v1, port: 80, weight: 90 }
        - { name: orders-v2, port: 80, weight: 10 }
```

## Interview questions
<details><summary>Ingress vs LoadBalancer Service?</summary>A LoadBalancer Service is L4, one cloud LB per service. Ingress is L7 HTTP routing, many services behind one LB, with host/path rules and TLS.</details>
<details><summary>Does creating an Ingress do anything on its own?</summary>No. Without an ingress controller watching that ingress class, the object is just stored.</details>

## Quick recap
Ingress = L7 host/path routing + TLS to Services, implemented by a controller. Gateway API is the role-oriented, more expressive replacement.
