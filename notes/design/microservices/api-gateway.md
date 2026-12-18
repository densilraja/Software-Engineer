# API Gateway & BFF

> **Level:** Intermediate · An API gateway is the single entry point for clients into a microservices system.

## In one line

An API gateway is the single entry point for clients into a microservices system.

## Real-life analogy

Think of it like a gated apartment colony with a public lobby (public subnet) for visitors, private flats behind a second gate, and a security guard checking every entry.

## Why it exists

- **Without it:** Without **API Gateway & BFF**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** An API gateway is the single entry point for clients into a microservices system.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Mobile app** → **API Gateway / BFF** (`GET /bff/orders/42/screen`): One request for the whole screen.
2. **API Gateway / BFF** → **JWT check** (`validate JWT`): Authentication happens once at the edge.
3. **API Gateway / BFF** → **Rate limiter** (`token available?`): Per-user rate limit.
4. **API Gateway / BFF** → **order-service, shipping-service, user-service** (`parallel calls`): The BFF fans out to internal services (with timeouts).
5. **API Gateway / BFF** → **Mobile app** (`one compact JSON`): Fewer round trips over the mobile network; internal topology stays hidden.
6. **Mobile app** → **API Gateway / BFF** (`250 req in 10 s`): A buggy client loops.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### BFF

```text
mobile app → mobile-BFF  (small payloads, aggregated for screens)
web app    → web-BFF     (richer data)
partners   → public API gateway (keys, quotas, versioning)
```
Each frontend team owns its BFF; avoids one gateway full of client-specific logic.

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Skipping the basics of **API Gateway & BFF** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **API Gateway & BFF** locally.
- Copying a snippet from the internet without checking how **API Gateway & BFF** behaves under real production load.

## Interview corner

<details><summary>Why use an API gateway?</summary>
To give clients one endpoint and centralise cross-cutting concerns like auth, rate limiting, routing and TLS, hiding internal service topology.
</details>

<details><summary>What is a BFF?</summary>
A backend dedicated to one frontend that aggregates and shapes data for its screens, owned by that frontend's team.
</details>

<details><summary>What shouldn't go in a gateway?</summary>
Business logic and domain rules; those belong in services.
</details>

## Quick revision

- **What it is:** An API gateway is the single entry point for clients into a microservices system.
- One door: routing, auth, limits, TLS, observability.
- BFF per client type for tailored APIs.
- Keep it thin and highly available.
- Gateway becoming a **monolith** with business logic → keep it thin.

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
