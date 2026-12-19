# API Gateway

> **Level:** Intermediate · An API Gateway is the single entry point for external clients into a microservices fleet: centralizing routing, auth, rate limiting, TLS, logging and observability.

## In one line

An API Gateway is the single entry point for external clients into a microservices fleet: centralizing routing, auth, rate limiting, TLS, logging and observability.

## Real-life analogy

An API Gateway is the main security gate of a tech park. Every visitor shows their ID once at the gate, then gets directed to Building A, B, or C.

## Why it exists

- **Without it:** Without **API Gateway**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** An API Gateway is the single entry point for external clients into a microservices fleet: centralizing routing, auth, rate limiting, TLS, logging and observability.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Food app clients** → **API Gateway** (`HTTPS + JWT`): All outside traffic enters at api.foodapp.in.
2. **API Gateway** (`auth + rate limit`): Bad tokens and bots are stopped here. Today it blocked 41,000 scraper requests.
3. **API Gateway** → **order-service**, **payment-service** (`route by path`): /orders/** goes to order-service, /payments/** to payment-service. Apps never know internal addresses.

## Small example

```yaml
# Spring Cloud Gateway route
spring:
  cloud:
    gateway:
      routes:
        - id: orders
          uri: lb://order-service
          predicates: [Path=/v1/orders/**]
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Never put domain business logic inside the API Gateway: it turns into a tightly coupled monolith bottleneck.
- Run the gateway redundantly (multiple instances/AZs) so it never becomes a single point of failure.
- Skipping the basics of **API Gateway** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>What is the difference between a Load Balancer and an API Gateway?</summary>
A load balancer spreads traffic across identical replicas of a service. An API Gateway routes to many different services and adds API-level features: auth, rate limiting, transforms, and analytics.
</details>

<details><summary>Explain API Gateway in simple words.</summary>
An API Gateway is the single entry point for external clients into a microservices fleet: centralizing routing, auth, rate limiting, TLS, logging and observability. Think of it like this: An API Gateway is the main security gate of a tech park.
</details>

<details><summary>When would you use API Gateway in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** An API Gateway is the single entry point for external clients into a microservices fleet: centralizing routing, auth, rate limiting, TLS, logging and observability.
- One front door for auth, rate limiting, TLS, routing and telemetry.
- Keep it thin (no business logic) and highly available.
- **Cross-cutting concerns:** TLS termination, JWT verification, rate limiting, CORS, request ID injection, access logs.
- **Routing & composition:** path/host routing, canary weights, optional **BFF (Backend for Frontend)** aggregation.
