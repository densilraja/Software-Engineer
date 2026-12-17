# Delivery Semantics

> Failures happen between "process" and "commit". Where you commit decides whether a record can be **lost** or **duplicated**. Kafka supports **at-most-once**, **at-least-once**, and **exactly-once** (within Kafka) via idempotent producers and transactions.

## The three
| Semantics | Consumer pattern | On crash |
|---|---|---|
| **At-most-once** | Commit, then process | Record may be lost |
| **At-least-once** | Process, then commit | Record may be processed twice |
| **Exactly-once** | Atomic process + commit (Kafka transactions) or idempotent processing | Neither |

At-least-once + **idempotent consumers** is the most common real-world choice.

## Producer side
- `enable.idempotence=true` → no duplicates from producer retries.
- **Transactions** (`transactional.id`) → write to several partitions + commit consumer offsets **atomically**.

## Exactly-once read-process-write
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
Downstream consumers use `isolation.level=read_committed` to skip aborted records. Kafka Streams does all this with `processing.guarantee=exactly_once_v2`.

## Beyond Kafka
EOS covers Kafka → Kafka. Side effects outside (DB write, email, payment API) need:
- **Idempotency keys** / dedupe table (`processed_events(event_id PRIMARY KEY)`).
- **Outbox pattern** for DB + event consistency.
- Upserts instead of inserts.

## Interview questions
<details><summary>How do you avoid double-charging when a consumer may see a message twice?</summary>Make the handler idempotent: store the event/payment id with a unique constraint and skip if already processed, or pass an idempotency key to the payment provider.</details>
<details><summary>Does Kafka give exactly-once to my database?</summary>No — transactions cover Kafka topics and offsets. For external systems, combine at-least-once delivery with idempotent writes or store offsets in the same DB transaction.</details>

## Quick recap
Commit-then-process = at-most-once; process-then-commit = at-least-once; transactions + read_committed = exactly-once inside Kafka; idempotency outside.
