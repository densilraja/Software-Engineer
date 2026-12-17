# Transactional Outbox & CDC

> The **dual-write problem**: a service updates its database **and** publishes a message, but these two can't be atomic. If it crashes between them, the system becomes inconsistent. The **outbox pattern** stores the message in the same DB transaction; a relay or **Change Data Capture (CDC)** publishes it.

## The problem
```java
@Transactional
void placeOrder(Order o) {
  repo.save(o);
  kafka.send("orders", new OrderPlaced(o.id()));   // ❌ commit may fail after send, or crash before send
}
```
| Failure | Result |
|---|---|
| Send succeeds, commit fails | Event for an order that doesn't exist |
| Commit succeeds, crash before send | Order exists, nobody knows (no payment, no email) |

## Outbox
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

## Publishing the outbox
| Relay | How | Notes |
|---|---|---|
| **Polling publisher** | Job selects unpublished rows, sends, marks published | Simple; adds DB load and latency |
| **CDC (log tailing)** | Debezium reads the DB's WAL/binlog and streams outbox inserts to Kafka | Low latency, no polling; needs Kafka Connect |

Either way delivery is **at-least-once** → consumers must be idempotent (dedupe by event id).

## CDC beyond outbox
Debezium can stream **all** table changes: keep search indexes, caches and analytics in sync, or migrate data from a monolith without touching its code.

## Inbox (consumer side)
Store processed message ids in the consumer's DB in the same transaction as the business change → exactly-once *effect*.

## Interview questions
<details><summary>What is the dual-write problem?</summary>Writing to two systems (DB and broker) without a shared transaction, so a failure between writes leaves them inconsistent.</details>
<details><summary>How does the outbox solve it?</summary>The event is written in the same local transaction as the state change; a separate process reliably publishes it later.</details>
<details><summary>Polling vs CDC relay?</summary>Polling is simple but adds load and delay; CDC reads the transaction log for low-latency publishing without queries.</details>

## Quick recap
- Never write DB + broker in one "transaction".
- Outbox row in the same transaction; relay publishes.
- At-least-once → idempotent consumers (inbox).
