# Transactional Outbox & CDC

> **Level:** Advanced · The dual-write problem: a service updates its database and publishes a message, but these two can't be atomic.

## In one line

The dual-write problem: a service updates its database and publishes a message, but these two can't be atomic.

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **Transactional Outbox & CDC**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The dual-write problem: a service updates its database and publishes a message, but these two can't be atomic.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Outbox + CDC**

1. **order-service** → **orders table** (`INSERT order #48213`): Same database transaction...
2. **order-service** → **outbox table** (`INSERT OrderPlaced; COMMIT`): ...so the order and its event are saved together, or neither is.
3. **outbox table** → **MySQL binlog** (`written to binlog`): Every committed change lands in MySQL's binlog.
4. **Debezium** → **MySQL binlog** (`read binlog`): Debezium tails the log, no polling queries on the table.
5. **Debezium** → **Kafka** (`publish OrderPlaced`): Sent at least once, even if Debezium restarts in the middle.
6. **Kafka** → **restaurant-service** (`deliver`): The restaurant tablet rings. Duplicates are ignored by event id.

**Without outbox: the lost order**

7. **order-service** → **orders table** (`INSERT order; COMMIT`): Ravi's order is saved and he is charged.
8. **order-service** (`pod restarts before kafka.send()`): A deploy kills the pod between the two writes.
9. **Kafka** (`no OrderPlaced`): The restaurant never hears about it. Ravi waits an hour for food that was never cooked.

## Small example

```java
@Transactional
void placeOrder(Order o) {
  repo.save(o);
  kafka.send("orders", new OrderPlaced(o.id()));   // ❌ commit may fail after send, or crash before send
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Outbox

```sql
CREATE TABLE outbox (
  id UUID PRIMARY KEY, aggregate_type TEXT, aggregate_id TEXT,
  type TEXT, payload JSONB, created_at TIMESTAMPTZ DEFAULT now(), published_at TIMESTAMPTZ
);
```
```java
@Transactional
void placeOrder(Order o) {
  repo.save(o);
  outbox.save(new OutboxEvent("Order", o.id(), "OrderPlaced", toJson(o)));   // same transaction ✅
}
```
Both rows commit together or not at all.

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Never write DB + broker in one "transaction".
- Skipping the basics of **Transactional Outbox & CDC** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Transactional Outbox & CDC** locally.

## Interview corner

<details><summary>What is the dual-write problem?</summary>
Writing to two systems (DB and broker) without a shared transaction, so a failure between writes leaves them inconsistent.
</details>

<details><summary>How does the outbox solve it?</summary>
The event is written in the same local transaction as the state change; a separate process reliably publishes it later.
</details>

<details><summary>Polling vs CDC relay?</summary>
Polling is simple but adds load and delay; CDC reads the transaction log for low-latency publishing without queries.
</details>

## Quick revision

- **What it is:** The dual-write problem: a service updates its database and publishes a message, but these two can't be atomic.
- Never write DB + broker in one "transaction".
- Outbox row in the same transaction; relay publishes.
- At-least-once → idempotent consumers (inbox).
- **Watch out:** Never write DB + broker in one "transaction".

<details><summary>Quick comparison table (extra reference)</summary>

| Failure | Result |
|---|---|
| Send succeeds, commit fails | Event for an order that doesn't exist |
| Commit succeeds, crash before send | Order exists, nobody knows (no payment, no email) |

</details>
