# Dead Letters & Retry

> **Level:** Intermediate · Rejected, expired or over-limit messages go to a dead-letter exchange, which lets you retry with a delay and park poison messages safely.

## In one line

Retry a failing message a few times with a delay, then move it to a dead-letter queue where a human can look at it.

## Real-life analogy

A courier tries to deliver a parcel, nobody is home, so it goes back to the depot and is tried again tomorrow. After three failed attempts it is moved to the "undeliverable" shelf and someone calls the customer, instead of the van circling the same street forever.

## Why it exists

- **Without it:** a message that always fails is requeued instantly and forever, burning CPU and blocking the queue, or it is dropped and lost.
- **With it:** temporary problems get time to recover, and permanent problems are isolated with full context for debugging.

## How it works

Each numbered step below matches one move in the animation above.

1. **payments queue** → **payment consumer** (`deliver`): A message arrives that the consumer can't process (bad data or a down dependency).
2. **payment consumer** → **retry queue** (`reject → retry`): Instead of requeueing immediately (a tight loop), it goes to a retry queue with a TTL.
3. **retry queue** → **payments queue** (`TTL expired`): When the TTL expires, the retry queue dead-letters it back to the main queue for another attempt.
4. **payment consumer** → **dead-letter exchange** (`attempt 3 failed`): After the last attempt the consumer rejects with requeue=false.
5. **dead-letter exchange** → **payments.dlq** (`x-death headers`): The broker routes it to the DLQ with headers showing why and how many times it died.
6. **payments.dlq** → **On-call** (`alert on depth > 0`): Someone inspects it, fixes the cause and replays it with the shovel plugin or a small script.

## Small example

```java
@Bean Queue payments() {
    return QueueBuilder.durable("payments")
        .deadLetterExchange("payments.dlx")
        .deadLetterRoutingKey("payments.dead")
        .build();
}
@Bean DirectExchange dlx() { return new DirectExchange("payments.dlx"); }
@Bean Queue dlq() { return QueueBuilder.durable("payments.dlq").build(); }
@Bean Binding dlqBinding() { return BindingBuilder.bind(dlq()).to(dlx()).with("payments.dead"); }
```

```yaml
spring.rabbitmq.listener.simple:
  default-requeue-rejected: false     # after retries, reject without requeue → DLX
  retry:
    enabled: true
    max-attempts: 3
    initial-interval: 1s
    multiplier: 2
```

**Expected output** (headers of a message in `payments.dlq`):

```text
x-death: [{queue=payments, reason=rejected, count=1, exchange=orders}]
x-exception-message: Card network timeout
```

## Hands-on: more code and commands

### Reasons a message is dead-lettered

| Reason | Trigger |
|---|---|
| rejected | `basicNack`/`basicReject` with `requeue=false` |
| expired | message or queue TTL ran out |
| maxlen | queue length limit reached (`x-overflow: reject-publish-dlx`) |
| delivery_limit | quorum queue `x-delivery-limit` exceeded |

### Retry without blocking the consumer: TTL retry queue

```bash
rabbitmqadmin declare queue name=payments.retry durable=true \
  arguments='{"x-message-ttl":10000,"x-dead-letter-exchange":"orders","x-dead-letter-routing-key":"payment.charge"}'
```

The consumer publishes a failed message to `payments.retry`. After 10 seconds it expires and is dead-lettered back to the main exchange for another try. Count attempts with a header or the `x-death` count.

### Quorum queue delivery limit (simplest option)

```bash
rabbitmqadmin declare queue name=payments durable=true \
  arguments='{"x-queue-type":"quorum","x-delivery-limit":5,"x-dead-letter-exchange":"payments.dlx"}'
```

### Replay from the DLQ

```bash
rabbitmqadmin get queue=payments.dlq count=5 ackmode=ack_requeue_true   # inspect
# move everything back after a fix (shovel plugin)
rabbitmqctl set_parameter shovel replay-dlq \
 '{"src-queue":"payments.dlq","dest-exchange":"orders","dest-exchange-key":"payment.charge","src-delete-after":"queue-length"}'
```

## Real project use

A payment worker retries card-network timeouts three times with 1s, 2s and 4s delays. Validation errors (bad card format) skip retries and go straight to the DLQ. A Prometheus alert fires when `payments.dlq` has any messages, and the runbook explains how to inspect and replay them.

## Common mistakes

- Retrying validation errors that can never succeed.
- In-process retries with long sleeps that hold the message and the consumer thread.
- No alert on the DLQ, so it silently fills up for weeks.
- Replaying DLQ messages before fixing the cause, sending them straight back.

## Interview corner

<details><summary>What is a dead-letter exchange?</summary>
An exchange configured on a queue (x-dead-letter-exchange) where messages are republished when they are rejected without requeue, expire, exceed the queue length or the delivery limit.
</details>

<details><summary>How do you implement delayed retries in RabbitMQ?</summary>
Use a retry queue with a message TTL whose dead-letter exchange points back to the main exchange, or the delayed-message plugin, or Spring Retry with backoff for short delays. Count attempts and send to a DLQ after the limit.
</details>

<details><summary>What is a poison message?</summary>
A message that fails every time it is processed, usually because of bad data or a bug. Without a retry limit it loops forever and can block the queue.
</details>

## Quick revision

- **DLX** receives rejected, expired, overflowed or over-delivered messages.
- **Retry with delay** via TTL retry queues or Spring Retry backoff.
- **Retry only transient errors;** send validation errors straight to the DLQ.
- **Alert on DLQ depth** and keep a replay runbook.
- **x-death header** shows why and how many times a message died.
