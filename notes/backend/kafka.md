# Apache Kafka

> **Level:** Beginner · understand Kafka's log-based design, partitions and consumer groups, delivery guarantees, and how to use it from Spring Boot in an event-driven system.

## In one line

understand Kafka's log-based design, partitions and consumer groups, delivery guarantees, and how to use it from Spring Boot in an event-driven system.

## Real-life analogy

Kafka is like a busy post office conveyor belt with numbered lanes (partitions) and a receipt book. Producers drop letters on, and multiple consumer groups can each read the same letters at their own pace: or replay yesterday's mail.

## Why it exists

- **Without it:** Without **Apache Kafka**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** understand Kafka's log-based design, partitions and consumer groups, delivery guarantees, and how to use it from Spring Boot in an event-driven system.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Producer** (`key = orderId 42`): The partition is hash(key) % partitions, so all events for order 42 go to the same partition and stay in order.
2. **Producer** → **P1 leader** (`OrderPlaced(42)`): Producers batch and compress records and send them straight to the partition's leader broker.
3. **P1 leader** (`append offset 656`): A partition is an append-only, immutable log on disk.
4. **P1 leader** → **P1 follower** (`replicate`): Followers fetch from the leader.
5. **P1 leader** → **Producer** (`ack (acks=all)`): With acks=all and min.insync.replicas=2 the write survives a broker crash.
6. **Producer** → **P0 leader** (`PaymentDone(17)`): Another key, another partition.

## Small example

```bash
kafka-topics.sh --create --topic orders --partitions 6 --replication-factor 3 --bootstrap-server localhost:9092
kafka-console-producer.sh --topic orders --bootstrap-server localhost:9092 --property parse.key=true --property key.separator=:
kafka-console-consumer.sh --topic orders --from-beginning --group debug --bootstrap-server localhost:9092
kafka-consumer-groups.sh --describe --group billing --bootstrap-server localhost:9092   # shows LAG
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### 5. Spring Boot example

```yaml
spring:
  kafka:
    bootstrap-servers: localhost:9092
    producer:
      key-serializer: org.apache.kafka.common.serialization.StringSerializer
      value-serializer: org.springframework.kafka.support.serializer.JsonSerializer
      acks: all
    consumer:
      group-id: billing
      auto-offset-reset: earliest
      enable-auto-commit: false
      key-deserializer: org.apache.kafka.common.serialization.StringDeserializer
      value-deserializer: org.springframework.kafka.support.serializer.JsonDeserializer
      properties:
        spring.json.trusted.packages: "com.acme.events"
    listener:
      ack-mode: record
```
```java
@Service
@RequiredArgsConstructor
class OrderEvents {
    private final KafkaTemplate<String, OrderPlaced> kafka;

    void publish(OrderPlaced e) {
        kafka.send("orders", e.orderId(), e)         // key = orderId → ordering per order
             .whenComplete((res, ex) -> {
                 if (ex != null) log.error("publish failed", ex);
             });
    }
}

@Component
class BillingListener {
    @KafkaListener(topics = "orders", groupId = "billing", concurrency = "3")
    void on(OrderPlaced e) {
        if (processed.exists(e.eventId())) return;   // idempotency
        billing.charge(e);
        processed.save(e.eventId());
    }
}

@Bean
DefaultErrorHandler errorHandler(KafkaTemplate<Object, Object> t) {
    // retry 3 times with backoff, then send to orders.DLT (dead-letter topic)
    return new DefaultErrorHandler(new DeadLetterPublishingRecoverer(t), new FixedBackOff(1000L, 3));
}
```

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Apache Kafka** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Apache Kafka** locally.
- Copying a snippet from the internet without checking how **Apache Kafka** behaves under real production load.

## Interview corner

<details><summary>How does Kafka guarantee ordering?</summary>
Only within a partition. Send related events with the same key so they land in the same partition, and keep max.in.flight with idempotence enabled to preserve order on retries.
</details>

<details><summary>What happens if there are more consumers than partitions?</summary>
Extra consumers sit idle. Partitions cap the group's parallelism.
</details>

<details><summary>How do you avoid losing messages?</summary>
acks=all, min.insync.replicas=2, replication factor 3, idempotent producer, unclean leader election disabled, and commit offsets only after processing.
</details>

<details><summary>How do you handle a poison message?</summary>
Retry a bounded number of times with backoff, then send it to a dead-letter topic with error headers so the partition isn't blocked, and alert on DLT volume.
</details>

<details><summary>Kafka vs RabbitMQ?</summary>
Kafka: high-throughput replayable log, ordering per partition, many independent consumers. RabbitMQ: smart broker with flexible routing, per-message acks, priorities and lower latency for task queues.
</details>

## Quick revision

- **What it is:** understand Kafka's log-based design, partitions and consumer groups, delivery guarantees, and how to use it from Spring Boot in an event-driven system.
- Partition = `hash(key) % numPartitions` (no key → sticky round-robin batches).
- **Same key → same partition → ordered.** Use the entity id (orderId, userId) as key.
- More partitions = more parallelism, but more open files, longer rebalances and leader elections. You can increase partitions later but it breaks key → partition mapping.
- Each partition is consumed by **exactly one consumer in a group** at a time. Max useful consumers = partitions.

<details><summary>Quick comparison table (extra reference)</summary>

| Kafka | Traditional queue (RabbitMQ/SQS) |
|---|---|
| Messages retained by time/size, **replayable** | Deleted once consumed/acked |
| Consumers **pull** and track their own offsets | Broker pushes and tracks delivery |
| Many independent consumer groups read the same data | Competing consumers on one queue |
| Ordering per partition, massive throughput | Flexible routing, per-message acks, priorities |

</details>
