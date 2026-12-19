# Message Queues & Async

> **Level:** Intermediate · Putting a queue or log between services lets the producer respond fast while consumers work at their own pace.

## In one line

Putting a queue or log between services lets the producer respond fast while consumers work at their own pace.

## Real-life analogy

A message queue is like the kitchen order rail at a busy restaurant. Waiters clip order slips on one end; chefs cook them at their own steady speed from the other.

## Why it exists

- **Without it:** Without **Message Queues & Async**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Putting a queue or log between services lets the producer respond fast while consumers work at their own pace.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Async flow**

1. **User** → **Order API** (`POST /orders`): Ravi places an order.
2. **Order API** → **DB** (`INSERT order + outbox row (one tx)`): The event is saved in the same transaction as the order.
3. **Order API** → **User** (`201 Created in 40 ms`): Ravi sees the order screen at once.
4. **Outbox relay** → **DB** (`read new outbox rows`): A relay picks up the event.
5. **Outbox relay** → **Broker** (`publish OrderPlaced`): Delivered at least once.
6. **Broker** → **Payment consumer**, **Email consumer** (`consume`): Payment and email work on their own, each scaled by queue depth.

**Duplicate delivery**

7. **Broker** → **Payment consumer** (`OrderPlaced #9002`): Payment charges the card.
8. **Payment consumer** (`crash before ack`): The broker never got the ack.
9. **Broker** → **Payment consumer** (`redeliver #9002`): At least once delivery means it comes again.
10. **Payment consumer** (`id seen before, skip`): The dedupe check stops a double charge.

## Small example

```text
Sync:  user → API → payment → inventory → email → response (slowest + any failure blocks)
Async: user → API → save order + publish OrderPlaced → 202/201 quickly
                         ↘ payment, inventory, email consume independently
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Message Queues & Async.

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Skipping the basics of **Message Queues & Async** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Message Queues & Async** locally.
- Copying a snippet from the internet without checking how **Message Queues & Async** behaves under real production load.

## Interview corner

<details><summary>Why add a queue between services?</summary>
To decouple availability and speed: producers aren't blocked by slow or failing consumers, spikes are buffered, and work can be retried or fanned out.
</details>

<details><summary>How do you get exactly-once processing?</summary>
Use at-least-once delivery and make processing idempotent (dedup by message id or idempotent operations), or use transactional features like Kafka transactions within Kafka.
</details>

<details><summary>What problem does the outbox pattern solve?</summary>
The dual-write problem: a DB commit and a message publish can't be atomic, so the event is stored in the same transaction and published reliably afterwards.
</details>

## Quick revision

- **What it is:** Putting a queue or log between services lets the producer respond fast while consumers work at their own pace.
- Async = decouple, buffer, retry, fan out.
- Queues delete on ack; logs retain and replay.
- At-least-once + idempotency; outbox for reliable publishing.
- Dedup table of processed message ids (`INSERT … ON CONFLICT DO NOTHING`).

<details><summary>Quick comparison table (extra reference)</summary>

| | Queue (RabbitMQ, SQS) | Log (Kafka, Kinesis, Pulsar) |
|---|---|---|
| Message after consumption | Deleted (acked) | Retained for a period |
| Replay | No | Yes (reset offsets) |
| Multiple consumer groups | Need fan-out exchanges/topics | Native |
| Ordering | Per queue (FIFO variants) | Per partition |
| Typical use | Task/work queues | Event streaming, CDC, analytics |

</details>
