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

1. **Order service** → **orders table** (`INSERT order`): Same local transaction…
2. **Order service** → **outbox table** (`INSERT OrderPlaced; COMMIT`): …both rows commit atomically, or neither does.
3. **outbox table** → **DB WAL** (`change recorded in log`): Every committed change is in the write-ahead log.
4. **Debezium CDC** → **DB WAL** (`tail log`): CDC streams new outbox rows without polling queries.
5. **Debezium CDC** → **Kafka** (`publish OrderPlaced`): Guaranteed to be published eventually (at least once).
6. **Kafka** → **Payment consumer** (`deliver`): The consumer dedupes by event id in case of redelivery.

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
