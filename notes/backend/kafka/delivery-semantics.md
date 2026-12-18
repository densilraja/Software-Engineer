# Delivery Semantics

> **Level:** Advanced · Failures happen between "process" and "commit".

## In one line

Failures happen between "process" and "commit".

## Real-life analogy

Think of Kafka like a high-speed airport luggage belt with multiple lanes: bags drop on fast and every flight crew picks up its own at its own pace.

## Why it exists

- **Without it:** Without **Delivery Semantics**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Failures happen between "process" and "commit".

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **orders topic** → **Payment service** (`poll event 77`): Poll event 77
2. **Payment service** → **Offsets** (`commit first`): Offset committed before processing…
3. **Payment service** (`crash`): …crash now and event 77 is never processed: lost.
4. **orders topic** → **Payment service** (`poll event 77`): Poll event 77
5. **Payment service** → **payments topic** (`send result (in tx)`): BeginTransaction()
6. **Payment service** → **Offsets** (`sendOffsetsToTransaction`): Offsets are part of the same transaction.

## Small example

```java
producer.initTransactions();
while (true) {
    var records = consumer.poll(Duration.ofMillis(200));
    producer.beginTransaction();
    for (var r : records) producer.send(new ProducerRecord<>("payments", r.key(), charge(r.value())));
    producer.sendOffsetsToTransaction(offsetsOf(records), consumer.groupMetadata());
    producer.commitTransaction();          // output + offsets committed together
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Upserts instead of inserts.
- Skipping the basics of **Delivery Semantics** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Delivery Semantics** locally.

## Interview corner

<details><summary>How do you avoid double-charging when a consumer may see a message twice?</summary>
Make the handler idempotent: store the event/payment id with a unique constraint and skip if already processed, or pass an idempotency key to the payment provider.
</details>

<details><summary>Does Kafka give exactly-once to my database?</summary>
No: transactions cover Kafka topics and offsets. For external systems, combine at-least-once delivery with idempotent writes or store offsets in the same DB transaction.
</details>

<details><summary>Explain Delivery Semantics in simple words.</summary>
Failures happen between "process" and "commit". Think of it like this: Think of Kafka like a high-speed airport luggage belt with multiple lanes: bags drop on fast and every flight crew picks up its own at its own pace.
</details>

## Quick revision

- **What it is:** Failures happen between "process" and "commit".
- `enable.idempotence=true` → no duplicates from producer retries.
- **Transactions** (`transactional.id`) → write to several partitions + commit consumer offsets **atomically**.
- **Idempotency keys** / dedupe table (`processed_events(event_id PRIMARY KEY)`).
- **Outbox pattern** for DB + event consistency.

<details><summary>Quick comparison table (extra reference)</summary>

| Semantics | Consumer pattern | On crash |
|---|---|---|
| **At-most-once** | Commit, then process | Record may be lost |
| **At-least-once** | Process, then commit | Record may be processed twice |
| **Exactly-once** | Atomic process + commit (Kafka transactions) or idempotent processing | Neither |

</details>
