# Message Queues & Async Processing

> Putting a **queue or log** between services lets the producer respond fast while consumers work at their own pace. It **decouples**, **buffers spikes**, enables **retries**, and lets several consumers react to the same event.

## Sync vs async
```text
Sync:  user → API → payment → inventory → email → response (slowest + any failure blocks)
Async: user → API → save order + publish OrderPlaced → 202/201 quickly
                         ↘ payment, inventory, email consume independently
```

## Queue vs log
| | Queue (RabbitMQ, SQS) | Log (Kafka, Kinesis, Pulsar) |
|---|---|---|
| Message after consumption | Deleted (acked) | Retained for a period |
| Replay | No | Yes (reset offsets) |
| Multiple consumer groups | Need fan-out exchanges/topics | Native |
| Ordering | Per queue (FIFO variants) | Per partition |
| Typical use | Task/work queues | Event streaming, CDC, analytics |

## Delivery semantics
| Semantics | Meaning | Achieved by |
|---|---|---|
| At-most-once | May lose, never duplicate | Ack before processing |
| **At-least-once** | Never lose, may duplicate | Ack after processing (default) |
| Exactly-once (effectively) | No loss, no visible duplicates | At-least-once + **idempotent consumers** / transactions |

## Making consumers idempotent
- Dedup table of processed message ids (`INSERT … ON CONFLICT DO NOTHING`).
- Natural idempotency: "set status = SHIPPED" vs "increment".
- Idempotency keys from producers.

## Reliability patterns
- **Outbox pattern**: write the event to an outbox table in the same DB transaction, a relay publishes it → no "saved but not published" gaps.
- **Retries with backoff**, then **dead-letter queue**.
- **Backpressure**: consumers pull; autoscale on queue depth/lag.
- Ordering: partition by key (orderId) when order matters.

## When not to use async
When the user needs the result immediately (login, balance check) or the added complexity isn't worth it.

## Interview questions
<details><summary>Why add a queue between services?</summary>To decouple availability and speed: producers aren't blocked by slow or failing consumers, spikes are buffered, and work can be retried or fanned out.</details>
<details><summary>How do you get exactly-once processing?</summary>Use at-least-once delivery and make processing idempotent (dedup by message id or idempotent operations), or use transactional features like Kafka transactions within Kafka.</details>
<details><summary>What problem does the outbox pattern solve?</summary>The dual-write problem: a DB commit and a message publish can't be atomic, so the event is stored in the same transaction and published reliably afterwards.</details>

## Quick recap
- Async = decouple, buffer, retry, fan out.
- Queues delete on ack; logs retain and replay.
- At-least-once + idempotency; outbox for reliable publishing.
