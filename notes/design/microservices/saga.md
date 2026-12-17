# Saga Pattern

> With a database per service, one business transaction (place order) spans several services, and a distributed ACID transaction (2PC) is impractical. A **saga** is a sequence of **local transactions**; if one step fails, previously completed steps are undone with **compensating transactions**.

## Example: place order
| Step | Service | Action | Compensation |
|---|---|---|---|
| 1 | Order | Create order (PENDING) | Cancel order |
| 2 | Payment | Charge card | Refund |
| 3 | Inventory | Reserve stock | Release stock |
| 4 | Shipping | Schedule delivery | Cancel shipment |
| 5 | Order | Mark CONFIRMED | — |

If step 3 fails (out of stock): refund (2), cancel order (1).

## Choreography vs orchestration
| | Choreography | Orchestration |
|---|---|---|
| Control | Services react to each other's events | A central orchestrator sends commands |
| Coupling | Loose, but flow is implicit | Flow explicit in one place |
| Good for | Few steps, simple flows | Complex flows, many steps, timeouts |
| Tools | Kafka events | Temporal, Camunda, AWS Step Functions, custom state machine |

```text
Choreography: OrderCreated → Payment (PaymentCompleted) → Inventory (StockReserved / StockFailed) → …
Orchestration: OrderSaga: send ChargePayment → on PaymentCompleted send ReserveStock → on StockFailed send RefundPayment, CancelOrder
```

## Design rules
- Every step and compensation must be **idempotent** (messages may be redelivered).
- Compensations are semantic undos (refund), not rollbacks; some actions can't be undone (email sent) → do them last.
- Order of steps: put the most likely-to-fail or non-compensatable steps late (or **pivot** step).
- Use the **outbox** to publish events reliably with local commits.
- Expect **intermediate states** visible to users (PENDING) → isolation is weaker than ACID; use semantic locks/statuses.

## Interview questions
<details><summary>Why not use 2PC across microservices?</summary>It requires all services and their databases to support it, blocks on coordinator failure, holds locks across the network and couples availability.</details>
<details><summary>Choreography or orchestration?</summary>Choreography for short flows with few participants; orchestration when the flow is complex, needs visibility, timeouts and retries in one place.</details>
<details><summary>What is a compensating transaction?</summary>A business operation that semantically reverses a completed step, like issuing a refund for a charge.</details>

## Quick recap
- Saga = local transactions + compensations.
- Choreography (events) vs orchestration (central coordinator).
- Idempotent steps, outbox, careful step ordering.
