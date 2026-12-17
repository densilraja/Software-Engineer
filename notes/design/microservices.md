# Microservices

> **Goal:** know when microservices are worth it, how services find and talk to each other, how to keep data consistent without distributed transactions, and how to make them resilient.

## 1. Monolith vs microservices
| | Modular monolith | Microservices |
|---|---|---|
| Deploy | One unit | Each service independently |
| Scaling | Whole app | Per service |
| Data | One DB | **Database per service** |
| Team fit | Small teams | Many teams owning services end to end |
| Complexity | In the code | In the network: latency, partial failure, consistency, ops |
| Debugging | Stack trace | Distributed tracing |

**Start with a well-modularised monolith**; split out services when team size, independent scaling or deploy cadence clearly demand it. A "distributed monolith" (services that must deploy together) has the costs of both.

## 2. Designing service boundaries
- Use **Domain-Driven Design**: bounded contexts (Orders, Payments, Inventory), aggregates, ubiquitous language.
- High cohesion inside, loose coupling outside. A service should own its data and business capability.
- Avoid chatty boundaries: if two services call each other for every request, they probably belong together.
- **Strangler fig pattern** to migrate a monolith gradually behind a routing layer.

## 3. Communication
| Style | Tech | Use when |
|---|---|---|
| Synchronous request/response | REST, gRPC | Need an answer now (queries, commands with immediate result) |
| Asynchronous messaging | Kafka, RabbitMQ, SQS | Notify others, long-running work, decoupling |
| Event-driven | Domain events (`OrderPlaced`) | Other services react without the producer knowing them |

- Prefer async for cross-service side effects; sync chains multiply latency and failure probability (5 services at 99.9% each → ~99.5%).
- Version APIs (`/v2`, or additive-only changes), use **consumer-driven contract tests** (Pact).

## 4. Infrastructure patterns
- **API Gateway:** single entry point; routing, authentication, rate limiting, request aggregation, TLS termination (Spring Cloud Gateway, Kong, AWS API Gateway). **BFF** (Backend for Frontend) = one gateway per client type.
- **Service discovery:** client-side (Eureka + client load balancing) or server-side (Kubernetes Services/DNS, AWS ALB).
- **Config server / externalised config:** Spring Cloud Config, Kubernetes ConfigMaps and Secrets.
- **Service mesh** (Istio, Linkerd): sidecar proxies handle mTLS, retries, timeouts, traffic splitting and telemetry without code changes.

## 5. Data management
- **Database per service**: no shared tables; other services use the API or events.
- Queries across services: **API composition** or **CQRS** read models built from events.
- **Saga** for multi-service business transactions:
  - **Choreography:** each service listens to events and emits the next (simple, but flow is implicit).
  - **Orchestration:** a central orchestrator tells each service what to do (explicit, easier to reason about).
  - Every step needs a **compensating action** (refund, release stock).
- **Transactional outbox:** write the business row and an `outbox` row in one local transaction; a relay (Debezium CDC or poller) publishes to Kafka. Solves "DB updated but event lost".
- **Idempotent consumers** because delivery is at-least-once.
- **Event sourcing** (optional): store events as the source of truth and rebuild state from them.

## 6. Resilience
```java
@CircuitBreaker(name = "payment", fallbackMethod = "paymentFallback")
@Retry(name = "payment")
@TimeLimiter(name = "payment")
public CompletableFuture<PaymentResult> charge(Order o) { … }

PaymentResult paymentFallback(Order o, Throwable t) { return PaymentResult.pending(); }
```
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

## 7. Observability
- **Logs** (structured, with correlation/trace id), **metrics** (RED: Rate, Errors, Duration per service), **traces** (OpenTelemetry → Jaeger/Tempo) to follow one request across services.
- Health endpoints for liveness/readiness.

## 8. Security
- Authenticate at the gateway (OAuth2/OIDC, JWT); propagate identity; services still authorise.
- Service-to-service: mTLS (mesh) or client-credentials tokens.
- Secrets in a vault (AWS Secrets Manager, HashiCorp Vault), never in images.

## 9. Deployment
One container image per service, deployed independently via CI/CD to Kubernetes; blue/green or canary releases; backward-compatible DB migrations (expand → migrate → contract).

## 10. Real-world workflow (matches the animation)
Client → API Gateway (JWT, rate limit) → discovery → Order service writes `PENDING` → orchestrated saga: reserve inventory → charge payment (timeout, retry, idempotency key) → on success, outbox event `OrderConfirmed` → Kafka → Notification. On repeated payment failure the circuit opens, the saga compensates (release stock) and returns a clean error.

## 11. Interview questions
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

## Resources
- *Building Microservices* (Sam Newman), microservices.io (Chris Richardson), Resilience4j docs
