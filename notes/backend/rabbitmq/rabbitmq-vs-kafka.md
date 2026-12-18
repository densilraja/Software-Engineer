# RabbitMQ vs Kafka

> **Level:** Intermediate · RabbitMQ is a smart broker that routes and deletes messages; Kafka is a durable, replayable log that consumers read at their own offsets.

## In one line

Use RabbitMQ for work queues and flexible routing; use Kafka for high-volume event streams that many consumers need to read and replay.

## Real-life analogy

RabbitMQ is a post office: letters are sorted into mailboxes and removed once collected. Kafka is a newspaper archive: every edition is kept on the shelf, and any reader can start from any date and read at their own speed without taking the paper away from anyone else.

## Why it exists

- **Without knowing the difference:** teams pick Kafka for a simple email job queue and fight offsets and partitions, or pick RabbitMQ for an analytics event stream and lose the ability to replay data.
- **With it:** you match the tool to the job, and sometimes use both.

## How it works

Each numbered step below matches one move in the animation above.

1. **Producer** → **RabbitMQ queue** (`send task`): RabbitMQ routes messages through exchanges to queues.
2. **RabbitMQ queue** → **Worker** (`push + ack`): Once acked, the message is gone. Great for job queues, RPC and complex routing.
3. **Producer** → **Kafka partition** (`append event`): Kafka appends the event to a partition log and keeps it for the retention period.
4. **Kafka partition** → **Analytics group** (`poll from offset`): Consumers pull and track their own offset. Many groups read the same data independently.
5. **Kafka partition** → **New service** (`replay history`): A new service can read last week's events. RabbitMQ can't do that because acked messages are deleted.

## Small example

```java
// RabbitMQ: a task that one worker should do once
rabbit.convertAndSend("jobs", "resize.image", new ResizeJob(imageId, 800));

// Kafka: a fact many systems care about, keyed for ordering per order
kafka.send("order-events", String.valueOf(orderId), new OrderPaid(orderId, amount));
```

**Expected output:**

```text
RabbitMQ: one image-worker resizes image 91, acks, message deleted
Kafka:    billing, analytics and search each read OrderPaid(42) from their own offsets; it stays for 7 days
```

## Hands-on: more code and commands

### Side by side

| | RabbitMQ | Kafka |
|---|---|---|
| Model | queues, broker pushes | partitioned log, consumers pull |
| After consumption | deleted on ack | kept until retention (or forever with compaction) |
| Replay | no (except streams) | yes, reset offsets |
| Ordering | per queue, weaker with many consumers | per partition (by key) |
| Routing | rich: direct, topic, fanout, headers | by topic and key only |
| Throughput | tens of thousands msg/s per queue | millions msg/s per cluster |
| Per-message features | priorities, TTL, delayed retry, DLX | none built in (handle in consumer) |
| Consumer scaling | add consumers to a queue | up to one consumer per partition per group |
| Typical use | task queues, RPC, notifications | event streaming, CDC, analytics, event sourcing |

### Decision checklist

- Need to replay history or let new services read old events? **Kafka.**
- Need per-message retries, priorities, delays or complex routing? **RabbitMQ.**
- Millions of events per second, stream processing (Kafka Streams, Flink)? **Kafka.**
- Simple background jobs in a small team? **RabbitMQ** (or even a database-backed queue).

## Real project use

A ride-hailing company streams GPS pings and trip events through Kafka for analytics, pricing and fraud detection, which all replay and reprocess data. The same company uses RabbitMQ for sending SMS, emails and push notifications, where each message is a task with retries and a DLQ.

## Common mistakes

- Using Kafka as a job queue and getting stuck because one slow message blocks its whole partition.
- Expecting RabbitMQ to keep data after consumers ack.
- Assuming Kafka keeps global order across partitions. Only per-partition order is guaranteed.
- Choosing by hype instead of by access pattern.

## Interview corner

<details><summary>What is the main architectural difference between RabbitMQ and Kafka?</summary>
RabbitMQ is a message broker that routes messages into queues and removes them once acknowledged. Kafka is a distributed append-only log where messages are retained and consumers track their own offsets, so data can be re-read.
</details>

<details><summary>How do they handle ordering?</summary>
RabbitMQ preserves order within a queue, but competing consumers and requeues can reorder processing. Kafka guarantees order within a partition, so you key related events (for example by orderId) to the same partition.
</details>

<details><summary>Which would you use for an order notification system and why?</summary>
RabbitMQ: each notification is a task, needs retries with delays and a DLQ, routing by channel (sms, email, push), and there is no need to replay. If the same order events also feed analytics, publish them to Kafka too.
</details>

## Quick revision

- **RabbitMQ:** smart broker, push, delete on ack, rich routing, per-message retry and TTL.
- **Kafka:** durable log, pull, retention and replay, per-partition order, huge throughput.
- **Tasks →** RabbitMQ. **Event streams →** Kafka.
- **Scaling Kafka consumers** is capped by partition count.
- **Both** give at-least-once by default, so consumers must be idempotent.
