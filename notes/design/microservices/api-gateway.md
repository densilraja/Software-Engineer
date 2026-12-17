# API Gateway & BFF

> An **API gateway** is the single entry point for clients into a microservices system. It handles cross-cutting concerns (routing, auth, rate limiting, TLS, CORS) so services don't each reimplement them. A **Backend for Frontend (BFF)** is a gateway tailored to one client type.

## Responsibilities
| Concern | Example |
|---|---|
| Routing | `/orders/**` → order-service, `/users/**` → user-service |
| Authentication | Validate JWT once, pass user id/claims downstream |
| Rate limiting & quotas | 100 req/min per API key |
| TLS termination, CORS | Certificates, browser rules in one place |
| Request aggregation | One call returns order + items + shipment |
| Protocol translation | REST outside, gRPC inside |
| Observability | Access logs, trace ids, metrics |
| Resilience | Timeouts, retries, circuit breakers |

## Spring Cloud Gateway example
```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: orders
          uri: lb://order-service              # service discovery + client-side LB
          predicates: [ Path=/api/orders/** ]
          filters:
            - StripPrefix=1
            - name: RequestRateLimiter
              args: { redis-rate-limiter.replenishRate: 50, redis-rate-limiter.burstCapacity: 100 }
            - name: CircuitBreaker
              args: { name: orders, fallbackUri: forward:/fallback/orders }
```
Other options: AWS API Gateway, Kong, Nginx/Envoy, Apigee, Traefik.

## BFF
```text
mobile app → mobile-BFF  (small payloads, aggregated for screens)
web app    → web-BFF     (richer data)
partners   → public API gateway (keys, quotas, versioning)
```
Each frontend team owns its BFF; avoids one gateway full of client-specific logic.

## Pitfalls
- Gateway becoming a **monolith** with business logic → keep it thin.
- Single point of failure → run multiple instances behind an LB.
- Extra hop latency → keep filters lightweight.

## Interview questions
<details><summary>Why use an API gateway?</summary>To give clients one endpoint and centralise cross-cutting concerns like auth, rate limiting, routing and TLS, hiding internal service topology.</details>
<details><summary>What is a BFF?</summary>A backend dedicated to one frontend that aggregates and shapes data for its screens, owned by that frontend's team.</details>
<details><summary>What shouldn't go in a gateway?</summary>Business logic and domain rules; those belong in services.</details>

## Quick recap
- One door: routing, auth, limits, TLS, observability.
- BFF per client type for tailored APIs.
- Keep it thin and highly available.
