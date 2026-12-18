# Queues, Acknowledgements & Prefetch

> **Level:** Intermediate · Manual acks make sure nothing is lost, prefetch spreads work fairly, and durable or quorum queues survive restarts.

## In one line

Ack a message only after the work is done, cap how many unacked messages each consumer holds, and make the handler safe to run twice.

## Real-life analogy

A restaurant kitchen ticket rail. Each cook takes at most a few tickets at a time (prefetch). A ticket is only thrown away when the dish leaves the kitchen (ack). If a cook walks out mid-shift, their tickets go back on the rail for someone else, so a dish might be started twice but never forgotten.

## Why it exists

- **Without acks:** a consumer crash after receiving but before finishing loses the message.
- **Without prefetch:** the first consumer grabs everything and the others sit idle while one machine struggles.

## How it works

Each numbered step below matches one move in the animation above.

**Competing consumers**

1. **orders queue** → **Consumer A** (`10 unacked msgs`): Each consumer gets at most prefetch unacknowledged messages, so work spreads evenly.
2. **orders queue** → **Consumer B** (`10 unacked msgs`): Add consumers to the same queue to scale out processing.
3. **Consumer A** → **Database** (`save order`): Do the work first.
4. **Consumer A** → **orders queue** (`basicAck`): Ack only after the work is committed. The broker then deletes the message and sends the next one.

**Consumer crashes**

5. **Consumer B** (`crash mid-batch`): Consumer B dies with 10 unacked messages.
6. **orders queue** → **Consumer A** (`redelivered=true`): The broker redelivers them to A. Processing must be idempotent because some may already be done.
7. **Consumer A** → **orders queue** (`ack`): Nothing is lost, at the cost of possible duplicates: at-least-once delivery.

## Small example

```yaml
spring:
  rabbitmq:
    listener:
      simple:
        acknowledge-mode: manual
        prefetch: 10
        concurrency: 2
        max-concurrency: 8
```

```java
@RabbitListener(queues = "orders")
void handle(OrderPlaced evt, Channel channel, @Header(AmqpHeaders.DELIVERY_TAG) long tag) throws IOException {
    try {
        if (!processed.exists(evt.eventId())) {      // idempotency check
            orderService.fulfil(evt);
            processed.save(evt.eventId());
        }
        channel.basicAck(tag, false);
    } catch (TransientException e) {
        channel.basicNack(tag, false, true);           // requeue
    } catch (Exception e) {
        channel.basicNack(tag, false, false);          // to DLQ
    }
}
```

**Expected output** in the management UI while running:

```text
orders   Ready: 1,240   Unacked: 20   Consumers: 2   Deliver rate: 180/s   Ack rate: 180/s
```

## Hands-on: more code and commands

### Ack modes

| Mode | When the broker deletes | Risk |
|---|---|---|
| auto (`autoAck=true` in the Java client) | as soon as it is sent | crash loses messages |
| manual | when you call `basicAck` | must ack every message |
| Spring `AUTO` container mode | when the listener returns without exception | simple and safe for most cases |

### Queue types

| Type | Use |
|---|---|
| Classic durable | single-node, simple cases |
| Quorum | replicated with Raft; default choice for production |
| Stream | append-only log with replay, Kafka-like |

```bash
rabbitmqadmin declare queue name=orders durable=true arguments='{"x-queue-type":"quorum"}'
```

### Choosing prefetch

Start with 10 to 50 for short tasks. Use 1 for long, uneven tasks (for example video encoding) so no consumer sits on a backlog. Very high prefetch hides queue depth and makes redelivery after a crash larger.

## Real project use

A food delivery app processes `order.placed` with four consumer instances, manual acks after the database commit, prefetch 20, and an idempotency table keyed by event id. During a traffic spike the queue grows, an autoscaler adds consumers based on queue depth, and nothing is lost when instances are recycled.

## Common mistakes

- Acking before the database commit, so a failure after the ack loses the work.
- Forgetting to ack in one code path, so unacked messages pile up until the consumer stops receiving.
- Requeueing on every exception, creating an infinite loop for bad data.
- Assuming exactly-once delivery and not deduplicating.

## Interview corner

<details><summary>What happens to unacknowledged messages when a consumer dies?</summary>
When its channel or connection closes, the broker puts all its unacked messages back in the queue (marked redelivered) and delivers them to other consumers.
</details>

<details><summary>What does prefetch (basic.qos) do?</summary>
It limits how many unacknowledged messages a consumer can have at once, which spreads work fairly across consumers and controls memory use.
</details>

<details><summary>Why are quorum queues recommended?</summary>
They replicate data across nodes using Raft, survive node failures without losing acked-by-broker messages, and replace the older mirrored classic queues.
</details>

<details><summary>How do you make a consumer idempotent?</summary>
Give every message a unique id and record processed ids (or use natural unique keys and upserts), so handling a redelivered message twice has no extra effect.
</details>

## Quick revision

- **Manual ack after the work commits.**
- **Unacked + consumer dies** → redelivered to others.
- **Prefetch** 10 to 50 for short tasks, 1 for long ones.
- **Quorum queues** for production durability.
- **At-least-once** → idempotent consumers.
