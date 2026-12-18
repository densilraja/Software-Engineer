# Saga Pattern

> **Level:** Advanced · With a database per service, one business transaction (place order) spans several services, and a distributed ACID transaction (2PC) is impractical.

## In one line

With a database per service, one business transaction (place order) spans several services, and a distributed ACID transaction (2PC) is impractical.

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **Saga Pattern**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** With a database per service, one business transaction (place order) spans several services, and a distributed ACID transaction (2PC) is impractical.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Order saga orchestrator** → **Order service** (`create order (PENDING)`): Each step is a local transaction in one service.
2. **Order saga orchestrator** → **Payment service** (`ChargePayment`): Payment succeeds.
3. **Order saga orchestrator** → **Inventory service** (`ReserveStock`): Stock reserved.
4. **Order saga orchestrator** → **Shipping service** (`ScheduleDelivery`): Delivery booked.
5. **Order saga orchestrator** → **Order service** (`mark CONFIRMED`): The saga completes.
6. **Order service** → **Customer** (`Order confirmed`): Eventually consistent: the user saw PENDING briefly.

## Small example

```text
Choreography: OrderCreated → Payment (PaymentCompleted) → Inventory (StockReserved / StockFailed) → …
Orchestration: OrderSaga: send ChargePayment → on PaymentCompleted send ReserveStock → on StockFailed send RefundPayment, CancelOrder
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Saga Pattern.

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Order of steps: put the most likely-to-fail or non-compensatable steps late (or **pivot** step).
- Idempotent steps, outbox, careful step ordering.
- Skipping the basics of **Saga Pattern** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why not use 2PC across microservices?</summary>
It requires all services and their databases to support it, blocks on coordinator failure, holds locks across the network and couples availability.
</details>

<details><summary>Choreography or orchestration?</summary>
Choreography for short flows with few participants; orchestration when the flow is complex, needs visibility, timeouts and retries in one place.
</details>

<details><summary>What is a compensating transaction?</summary>
A business operation that semantically reverses a completed step, like issuing a refund for a charge.
</details>

## Quick revision

- **What it is:** With a database per service, one business transaction (place order) spans several services, and a distributed ACID transaction (2PC) is impractical.
- Saga = local transactions + compensations.
- Choreography (events) vs orchestration (central coordinator).
- Idempotent steps, outbox, careful step ordering.
- Every step and compensation must be **idempotent** (messages may be redelivered).

<details><summary>Quick comparison table (extra reference)</summary>

| Step | Service | Action | Compensation |
|---|---|---|---|
| 1 | Order | Create order (PENDING) | Cancel order |
| 2 | Payment | Charge card | Refund |
| 3 | Inventory | Reserve stock | Release stock |
| 4 | Shipping | Schedule delivery | Cancel shipment |
| 5 | Order | Mark CONFIRMED | - |

</details>
