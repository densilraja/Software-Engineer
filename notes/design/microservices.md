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

**Happy path**

1. **Ravi's phone** → **API Gateway** (`POST /orders (2 x Chicken Biryani)`): Ravi taps "Place order" for 2 Chicken Biryani from Biryani House. The app sends one request to the single public entry point.
2. **API Gateway** → **Service registry** (`where is order-service?`): The gateway asks the registry which order-service instances are healthy right now. At 8 PM on a Friday there are 12 of them because autoscaling added more.
3. **API Gateway** → **order-service** (`route to instance 7 of 12`): The gateway forwards Ravi's request to one healthy instance.
4. **order-service** → **orders DB** (`INSERT order PENDING`): order-service saves the order in its own database. No other service can touch this table.
5. **order-service** → **restaurant-service** (`can you make 2 biryanis?`): Saga step 1: the restaurant service checks the kitchen is open and holds 2 portions.
6. **restaurant-service** → **order-service** (`accepted, ready in 25 min`): The restaurant accepts. Portions left tonight drop from 40 to 38.
7. **order-service** → **payment-service** (`charge ₹598 via UPI`): Saga step 2: payment is called with a timeout and an idempotency key, so a retry after a network blip never charges Ravi twice.
8. **payment-service** → **order-service** (`paid, UPI ref 4172`): Ravi approves the UPI request and the payment succeeds.
9. **order-service** → **Kafka** (`OrderConfirmed #48213`): The event is saved in an outbox table in the same transaction and relayed to Kafka, so it is never lost.
10. **Kafka** → **notification-service** (`consume`): notification-service sends "Your order is confirmed" without slowing down the order request.
11. **order-service** → **Ravi's phone** (`201 CONFIRMED, ETA 35 min`): Ravi sees the confirmation screen about 1.2 seconds after tapping the button.

**Payment provider is down**

12. **Ravi's phone** → **API Gateway** (`POST /orders`): Priya orders a pizza at the same time, while the UPI provider is having an outage.
13. **API Gateway** → **order-service** (`route`): Routed as before.
14. **order-service** → **restaurant-service** (`hold 1 pizza`): Saga step 1 succeeds: the restaurant holds one pizza.
15. **order-service** → **payment-service** (`charge ₹449`): The payment call times out three times in a row.
16. **payment-service** (`circuit breaker OPEN`): So many payment calls are failing that the circuit breaker opens. New orders fail fast in milliseconds instead of hanging for 30 seconds each.
17. **order-service** → **restaurant-service** (`release the pizza`): Compensation: the restaurant hold is undone because the next step failed.
18. **order-service** → **orders DB** (`status = CANCELLED`): The order row records what happened.
19. **order-service** → **Ravi's phone** (`"Payment is down, nothing was charged"`): Priya gets a clear message in about a second and can try cash on delivery. No money is stuck.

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
