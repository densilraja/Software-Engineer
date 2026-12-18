# API Gateway

> An API Gateway is the single entry point for external clients into a microservices fleet — centralizing routing, auth, rate limiting, TLS, logging and observability.

## Responsibilities

- **Cross-cutting concerns:** TLS termination, JWT verification, rate limiting, CORS, request ID injection, access logs.
- **Routing & composition:** path/host routing, canary weights, optional **BFF (Backend for Frontend)** aggregation.
- **Examples:** Kong, AWS API Gateway, Envoy, NGINX, Spring Cloud Gateway.

## Runnable example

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

## Common pitfalls (watch out)

- **Watch out:** Never put domain business logic inside the API Gateway — it turns into a tightly coupled monolith bottleneck.
- **Watch out:** Run the gateway redundantly (multiple instances/AZs) so it never becomes a single point of failure.

## Interview questions

<details><summary>What is the difference between a Load Balancer and an API Gateway?</summary>
A load balancer spreads traffic across identical replicas of a service. An API Gateway routes to many different services and adds API-level features: auth, rate limiting, transforms, and analytics.
</details>

## Quick recap

- One front door for auth, rate limiting, TLS, routing and telemetry.
- Keep it thin (no business logic) and highly available.
