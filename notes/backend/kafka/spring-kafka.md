# Spring for Apache Kafka

> **Level:** Intermediate · Publish and consume Kafka events from Spring Boot the way most teams do in production.

## In one line

`KafkaTemplate` sends records, `@KafkaListener` consumes them in a consumer group, and a `DefaultErrorHandler` with a `DeadLetterPublishingRecoverer` retries failures with backoff and parks poison messages on a `.DLT` topic.

## Real-life analogy

KafkaTemplate is the post box, @KafkaListener is the clerk who opens the mail, and the DLT is the "could not deliver" shelf that someone checks every morning.

## Why it exists

The raw Kafka client needs a lot of setup: serializers, threads, commits, error handling. Spring Kafka wires it from `application.yml` and gives you annotations and sensible defaults.

## How it works

```yaml
spring:
  kafka:
    bootstrap-servers: localhost:9092
    producer:
      key-serializer: org.apache.kafka.common.serialization.StringSerializer
      value-serializer: org.springframework.kafka.support.serializer.JsonSerializer
      acks: all
      properties:
        enable.idempotence: true
    consumer:
      group-id: notifier
      auto-offset-reset: earliest
      key-deserializer: org.apache.kafka.common.serialization.StringDeserializer
      value-deserializer: org.springframework.kafka.support.serializer.JsonDeserializer
      properties:
        spring.json.trusted.packages: "com.shop.events"
    listener:
      ack-mode: record
```

- Key = orderId, so all events of one order go to the same partition and stay in order.
- `acks=all` plus idempotence avoids lost and duplicate writes from producer retries.
- The listener container commits the offset after your method returns (ack-mode record or batch).
- An exception goes to the error handler: retry N times with backoff, then publish to `<topic>.DLT`.
- `concurrency` on the listener sets how many consumer threads (at most the partition count is useful).

## Small example

```java
@Service
@RequiredArgsConstructor
class OrderEvents {
    private final KafkaTemplate<String, OrderPlaced> kafka;

    void publish(Order o) {
        kafka.send("orders", String.valueOf(o.getId()), new OrderPlaced(o.getId(), o.getTotal()))
             .whenComplete((res, ex) -> {
                 if (ex != null) log.error("send failed for order {}", o.getId(), ex);
             });
    }
}

@Component
class OrderPlacedListener {
    @KafkaListener(topics = "orders", groupId = "notifier", concurrency = "3")
    void on(OrderPlaced e) {
        notifier.orderConfirmed(e.orderId());   // throw to trigger retry
    }
}
```

## Hands-on: more code and commands

```java
@Bean
DefaultErrorHandler errorHandler(KafkaTemplate<Object, Object> template) {
    var recoverer = new DeadLetterPublishingRecoverer(template);          // orders -> orders.DLT
    var backoff = new ExponentialBackOffWithMaxRetries(3);
    backoff.setInitialInterval(1_000);
    backoff.setMultiplier(2.0);
    var handler = new DefaultErrorHandler(recoverer, backoff);
    handler.addNotRetryableExceptions(IllegalArgumentException.class);  // bad data: straight to DLT
    return handler;
}

// Non-blocking retries with separate retry topics
@RetryableTopic(attempts = "4", backoff = @Backoff(delay = 1000, multiplier = 2))
@KafkaListener(topics = "payments")
void onPayment(PaymentEvent e) { ... }

@DltHandler
void dlt(PaymentEvent e, @Header(KafkaHeaders.EXCEPTION_MESSAGE) String why) { alert(e, why); }
```

```java
// Test with an embedded broker
@SpringBootTest
@EmbeddedKafka(partitions = 1, topics = "orders")
class OrderEventsTest { ... }
```

```bash
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders.DLT --from-beginning
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group notifier
```

## Real project use

- Order service publishes OrderPlaced; notification, analytics and loyalty each consume with their own group id.
- Payment webhooks consumed with @RetryableTopic so one slow provider doesn't block the partition.
- Outbox relay uses KafkaTemplate inside a scheduled job.

## Common mistakes

- Sending inside a DB transaction and assuming both commit together (use the outbox pattern).
- Random or null keys, losing per-order ordering.
- Catching and swallowing exceptions in the listener, so nothing is retried and nothing reaches the DLT.
- `concurrency` higher than the number of partitions (idle threads).
- Trusting all packages in the JSON deserializer.

## Interview corner

<details><summary>How do retries and DLT work in Spring Kafka?</summary>

DefaultErrorHandler retries the failed record in place with a BackOff. When retries are exhausted, DeadLetterPublishingRecoverer sends it to topic.DLT with exception headers and the offset is committed so the partition moves on. @RetryableTopic does the same with separate retry topics so the main partition is not blocked.
</details>

<details><summary>How do you get exactly-once?</summary>

For Kafka to Kafka: transactional producer (transactional-id) and read_committed consumers, so consume, produce and offset commit are atomic. With a database involved you make the consumer idempotent (unique key or processed-events table) because a DB and Kafka can't share one transaction.
</details>

## Quick revision

- KafkaTemplate send with a key; acks all and idempotence.
- @KafkaListener with group id and concurrency up to partitions.
- DefaultErrorHandler + DeadLetterPublishingRecoverer, or @RetryableTopic + @DltHandler.
- Idempotent consumers; outbox for DB plus Kafka.
