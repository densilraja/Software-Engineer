# Service Discovery

> **Level:** Intermediate · Service instances come and go (autoscaling, deploys, failures), so their IPs change constantly.

## In one line

Service instances come and go (autoscaling, deploys, failures), so their IPs change constantly.

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **Service Discovery**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Service instances come and go (autoscaling, deploys, failures), so their IPs change constantly.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **inventory #1** → **Registry** (`register + heartbeat`): Each instance registers its address under the name inventory-service.
2. **inventory #2** → **Registry** (`register + heartbeat`): Heartbeats every 30 s keep the lease alive.
3. **order-service** → **Registry** (`instances of inventory-service?`): The client fetches and caches the instance list.
4. **Registry** → **order-service** (`[10.0.3.11, 10.0.4.27]`): Healthy instances only.
5. **order-service** → **inventory #2** (`GET /api/stock (round robin)`): Client-side load balancing picks an instance.
6. **inventory #3** → **Registry** (`register`): Autoscaling adds an instance.

## Small example

```java
@Bean @LoadBalanced
RestClient.Builder lbClient() { return RestClient.builder(); }

String stock = lbClient.build().get()
    .uri("http://inventory-service/api/stock/{sku}", sku)   // logical name, not IP
    .retrieve().body(String.class);
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Spring Cloud with Eureka

```yaml
# order-service
spring.application.name: order-service
eureka.client.service-url.defaultZone: http://eureka:8761/eureka
```

### In Kubernetes

```text
Deployment pods (10.1.4.7, 10.1.9.2, …) ← selected by labels ← Service "inventory"
call http://inventory.prod.svc.cluster.local:8080 → CoreDNS → ClusterIP → kube-proxy → a ready pod
```
Readiness probes decide which pods are in the endpoints list. Usually no Eureka needed on Kubernetes.

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Skipping the basics of **Service Discovery** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Service Discovery** locally.
- Copying a snippet from the internet without checking how **Service Discovery** behaves under real production load.

## Interview corner

<details><summary>Client-side vs server-side discovery?</summary>
Client-side: the caller gets instance lists and load-balances itself (fewer hops, smarter, needs libraries). Server-side: a router/LB does it (simpler clients, extra hop).
</details>

<details><summary>How does Kubernetes do service discovery?</summary>
A Service gets a stable DNS name and virtual IP; CoreDNS resolves the name and kube-proxy forwards to ready pod endpoints.
</details>

<details><summary>Explain Service Discovery in simple words.</summary>
Service instances come and go (autoscaling, deploys, failures), so their IPs change constantly. Think of it like this: Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall…
</details>

## Quick revision

- **What it is:** Service instances come and go (autoscaling, deploys, failures), so their IPs change constantly.
- Find instances by logical name; registries track health.
- Client-side (Eureka) vs server-side (LB/K8s Service) vs DNS.
- On Kubernetes, Services + DNS are built in.
- **Self-registration**: instance registers on startup and sends heartbeats (Eureka client).

<details><summary>Quick comparison table (extra reference)</summary>

| Pattern | How | Examples |
|---|---|---|
| **Client-side discovery** | Client queries a registry, picks an instance (client-side LB) | Eureka + Spring Cloud LoadBalancer, Consul + client libs |
| **Server-side discovery** | Client calls a stable address; LB/router queries registry | AWS ALB + ECS, Kubernetes Service (kube-proxy), Envoy |
| **DNS-based** | Name resolves to instance IPs | Kubernetes CoreDNS, Consul DNS, AWS Cloud Map |

</details>
