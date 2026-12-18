# Microservices

> **Level:** Beginner · know when microservices are worth it, how services find and talk to each other, how to keep data consistent without distributed transactions, and how to make them resilient.

## In one line

know when microservices are worth it, how services find and talk to each other, how to keep data consistent without distributed transactions, and how to make them resilient.

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **Microservices**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** know when microservices are worth it, how services find and talk to each other, how to keep data consistent without distributed transactions, and how to make them resilient.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Mobile app** → **API Gateway** (`POST /orders`): One public entry point.
2. **API Gateway** → **Service registry** (`where is order-svc?`): Service discovery returns healthy instances (in Kubernetes this is just the Service DNS name).
3. **API Gateway** → **Order service** (`route`): Request goes to an Order service instance.
4. **Order service** → **Orders DB** (`INSERT status=PENDING`): Each service owns its database.
5. **Order service** → **Inventory** (`reserve(items)`): Saga step 1.
6. **Inventory** → **Order service** (`reserved`): Stock is held.

## Small example

```java
// Minimal example: Microservices
@CircuitBreaker(name = "payment", fallbackMethod = "paymentFallback")
@Retry(name = "payment")
@TimeLimiter(name = "payment")
public CompletableFuture<PaymentResult> charge(Order o) { … }

PaymentResult paymentFallback(Order o, Throwable t) { return PaymentResult.pending(); }
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### 6. Resilience

```yaml
resilience4j.circuitbreaker.instances.payment:
  failure-rate-threshold: 50
  sliding-window-size: 20
  wait-duration-in-open-state: 30s
resilience4j.retry.instances.payment:
  max-attempts: 3
  wait-duration: 200ms
  enable-exponential-backoff: true
```
| Pattern | Protects against |
|---|---|
| Timeout | Hanging calls holding threads |
| Retry + backoff + jitter | Transient failures (only for idempotent operations!) |
| Circuit breaker (Closed → Open → Half-open) | Cascading failure from a sick dependency |
| Bulkhead | One slow dependency exhausting all threads |
| Rate limiter | Overload |
| Fallback | Degrade gracefully (cached data, default) |

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Avoid chatty boundaries: if two services call each other for every request, they probably belong together.
- **Service mesh** (Istio, Linkerd): sidecar proxies handle mTLS, retries, timeouts, traffic splitting and telemetry without code changes.
- Secrets in a vault (AWS Secrets Manager, HashiCorp Vault), never in images.

## Interview corner

<details><summary>How do you keep data consistent across services without 2PC?</summary>
Sagas with compensating transactions, the outbox pattern for reliable events, idempotent consumers and accepting eventual consistency where the business allows it.
</details>

<details><summary>Orchestration vs choreography?</summary>
Orchestration: a coordinator drives steps, flow is explicit and centralised. Choreography: services react to each other's events, more decoupled but harder to trace and change.
</details>

<details><summary>How does a circuit breaker work?</summary>
Closed: calls pass and failures are counted. When the failure rate crosses a threshold it opens and calls fail fast. After a wait it goes half-open, lets a few trial calls through and closes again if they succeed.
</details>

<details><summary>Why shouldn't services share a database?</summary>
It couples them through the schema: one team's change breaks another, deployments can't be independent, and ownership of data rules is unclear.
</details>

<details><summary>When are microservices a bad idea?</summary>
Small team, unclear domain, early-stage product, or no investment in automation, observability and platform tooling.
</details>

## Quick revision

- **What it is:** know when microservices are worth it, how services find and talk to each other, how to keep data consistent without distributed transactions, and how to make them resilient.
- Use **Domain-Driven Design**: bounded contexts (Orders, Payments, Inventory), aggregates, ubiquitous language.
- High cohesion inside, loose coupling outside. A service should own its data and business capability.
- Avoid chatty boundaries: if two services call each other for every request, they probably belong together.
- **Strangler fig pattern** to migrate a monolith gradually behind a routing layer.

<details><summary>Quick comparison table (extra reference)</summary>

| | Modular monolith | Microservices |
|---|---|---|
| Deploy | One unit | Each service independently |
| Scaling | Whole app | Per service |
| Data | One DB | **Database per service** |
| Team fit | Small teams | Many teams owning services end to end |
| Complexity | In the code | In the network: latency, partial failure, consistency, ops |
| Debugging | Stack trace | Distributed tracing |

</details>
