# Service Discovery

> Service instances come and go (autoscaling, deploys, failures), so their IPs change constantly. **Service discovery** lets callers find healthy instances by **name** instead of hard-coded addresses.

## Patterns
| Pattern | How | Examples |
|---|---|---|
| **Client-side discovery** | Client queries a registry, picks an instance (client-side LB) | Eureka + Spring Cloud LoadBalancer, Consul + client libs |
| **Server-side discovery** | Client calls a stable address; LB/router queries registry | AWS ALB + ECS, Kubernetes Service (kube-proxy), Envoy |
| **DNS-based** | Name resolves to instance IPs | Kubernetes CoreDNS, Consul DNS, AWS Cloud Map |

## Registration
- **Self-registration**: instance registers on startup and sends heartbeats (Eureka client).
- **Third-party registration**: platform registers it (Kubernetes endpoints controller, ECS + Cloud Map).
Unhealthy/expired instances are removed after missed heartbeats or failed health checks.

## Spring Cloud with Eureka
```yaml
# order-service
spring.application.name: order-service
eureka.client.service-url.defaultZone: http://eureka:8761/eureka
```
```java
@Bean @LoadBalanced
RestClient.Builder lbClient() { return RestClient.builder(); }

String stock = lbClient.build().get()
    .uri("http://inventory-service/api/stock/{sku}", sku)   // logical name, not IP
    .retrieve().body(String.class);
```

## In Kubernetes
```text
Deployment pods (10.1.4.7, 10.1.9.2, …) ← selected by labels ← Service "inventory"
call http://inventory.prod.svc.cluster.local:8080 → CoreDNS → ClusterIP → kube-proxy → a ready pod
```
Readiness probes decide which pods are in the endpoints list. Usually no Eureka needed on Kubernetes.

## Concerns
- Registry must be highly available (cluster of nodes).
- Caching registry data on clients for resilience if the registry is down.
- Health checks must reflect real readiness.
- DNS TTL caching can delay updates.

## Interview questions
<details><summary>Client-side vs server-side discovery?</summary>Client-side: the caller gets instance lists and load-balances itself (fewer hops, smarter, needs libraries). Server-side: a router/LB does it (simpler clients, extra hop).</details>
<details><summary>How does Kubernetes do service discovery?</summary>A Service gets a stable DNS name and virtual IP; CoreDNS resolves the name and kube-proxy forwards to ready pod endpoints.</details>

## Quick recap
- Find instances by logical name; registries track health.
- Client-side (Eureka) vs server-side (LB/K8s Service) vs DNS.
- On Kubernetes, Services + DNS are built in.
