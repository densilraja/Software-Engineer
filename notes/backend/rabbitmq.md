# RabbitMQ

> **Level:** Intermediate · RabbitMQ is a message broker that routes messages from producers through exchanges into queues, and deletes each message once a consumer acknowledges it.

## In one line

RabbitMQ is a smart post office: you hand it a message with an address, it puts copies in the right mailboxes, and each mailbox is emptied as consumers confirm they handled the mail.

## Real-life analogy

A courier hub. Senders drop parcels at the counter with a pincode (routing key). Sorting rules (bindings) put each parcel into the right van (queue). Delivery staff (consumers) take parcels from their van and sign for each one (ack). An unsigned parcel goes back on the shelf for someone else to deliver.

## Why it exists

- **Without it:** the order service calls email, invoice and loyalty services directly. If one is slow or down, the order request slows down or fails.
- **With it:** the order service publishes one event and returns. Each consumer processes it at its own pace, retries on failure, and can be scaled or restarted without affecting the producer.

## How it works

Each numbered step below matches one move in the animation above.

1. **order-service** → **orders exchange** (`order.paid`): Producers never write to a queue directly. They publish to an exchange with a routing key.
2. **orders exchange** → **email queue** (`matches order.*`): Bindings decide which queues get a copy. Both queues match this key.
3. **orders exchange** → **invoice queue** (`matches order.paid`): Each matching queue gets its own copy of the message.
4. **email queue** → **email-service** (`deliver`): The broker pushes messages to consumers, up to the prefetch limit.
5. **email-service** → **email queue** (`ack`): After the email is sent, the consumer acks and the broker deletes the message.
6. **invoice queue** → **invoice-service** (`deliver`): The invoice service gets its own copy at its own pace.
7. **invoice-service** → **invoice queue** (`nack: DB down`): If processing fails, a nack (or a crash before ack) sends it back or to a dead-letter queue.

## Small example

```bash
docker run -d --name rabbit -p 5672:5672 -p 15672:15672 rabbitmq:4-management
# UI: http://localhost:15672  (guest / guest)
```

```java
// plain Java client
ConnectionFactory f = new ConnectionFactory();
try (Connection c = f.newConnection(); Channel ch = c.createChannel()) {
    ch.exchangeDeclare("orders", BuiltinExchangeType.TOPIC, true);
    ch.queueDeclare("email", true, false, false, null);
    ch.queueBind("email", "orders", "order.*");
    ch.basicPublish("orders", "order.paid", MessageProperties.PERSISTENT_TEXT_PLAIN,
                    "{\"orderId\":42}".getBytes(StandardCharsets.UTF_8));
}
```

**Expected output** (`rabbitmqctl list_queues name messages`):

```text
name    messages
email   1
```

## Hands-on: more code and commands

### Key terms

| Term | Meaning |
|---|---|
| Exchange | receives messages and routes them (direct, fanout, topic, headers) |
| Queue | stores messages until a consumer acks them |
| Binding | rule linking an exchange to a queue, with a routing pattern |
| Routing key | address on the message, matched against bindings |
| Ack / nack | consumer confirms success or failure |
| Prefetch | max unacked messages per consumer |
| DLX / DLQ | where rejected or expired messages go |
| Quorum queue | replicated, durable queue type for production |

### The lessons in this topic

Architecture & exchanges, queues/acks/prefetch, dead letters & retry, Spring AMQP, RabbitMQ vs Kafka, and a commands cheat sheet.

## Real project use

An e-commerce backend publishes `order.placed`, `order.paid` and `order.shipped` to a topic exchange. Email, invoice, warehouse and analytics services each bind their own queue to the keys they care about. Failed messages retry with a delay and end up in a dead-letter queue that pages the on-call engineer.

## Common mistakes

- Auto-ack mode, which deletes messages before they are processed, so a crash loses them.
- Non-durable queues or non-persistent messages in production.
- Unbounded prefetch, so one consumer hoards thousands of messages while others sit idle.
- Requeueing a poison message forever in a tight loop. Use a retry delay and a DLQ.

## Interview corner

<details><summary>What is the role of an exchange in RabbitMQ?</summary>
Producers publish to exchanges, not queues. The exchange uses its type and the bindings to decide which queues get a copy of each message.
</details>

<details><summary>What delivery guarantee does RabbitMQ give?</summary>
With durable queues, persistent messages, publisher confirms and manual acks you get at-least-once delivery. Consumers must be idempotent because redelivery can create duplicates.
</details>

<details><summary>When would you choose RabbitMQ over Kafka?</summary>
For task queues and work distribution, flexible routing, per-message acks, priorities, delayed retries and request-reply, when you don't need to replay history or handle very high event throughput.
</details>

## Quick revision

- **Flow:** producer → exchange → binding → queue → consumer → ack.
- **Exchange types:** direct, fanout, topic, headers.
- **Reliability:** durable/quorum queues, persistent messages, publisher confirms, manual acks.
- **Scaling:** competing consumers on one queue with a sensible prefetch.
- **Failures:** retry with delay, then dead-letter queue.
