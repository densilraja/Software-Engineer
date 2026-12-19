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

**Produce**

1. **order-service** (`key = order #48213`): Ravi places an order. order-service publishes OrderPlaced with the order id as the key. hash(key) % 3 picks partition 1, so every event for this order lands in the same place, in order.
2. **order-service** → **P1 leader** (`OrderPlaced #48213`): The event is batched with others from the same few milliseconds and sent straight to the leader of P1.
3. **P1 leader** (`append at offset 656`): The partition is an append only log. Ravi's event is record 656.
4. **P1 leader** → **P1 follower** (`replicate`): A follower on another broker copies it.
5. **P1 leader** → **order-service** (`ack (acks=all)`): Only after 2 copies exist does order-service get the ack. A broker crash now cannot lose the order.
6. **payment-service** → **P0 leader** (`PaymentDone #48177`): Meanwhile payment-service publishes a payment for another order. Different key, different partition.
7. **P0 leader** → **P0 follower** (`replicate`): Same safety for P0.

**Consume**

8. **billing-1** (`join group billing`): The billing team runs 2 consumers with the same group id. Kafka splits the 3 partitions between them.
9. **P0 leader** → **billing-1** (`poll P0`): billing-1 reads P0 and P1, billing-2 reads P2.
10. **P1 leader** → **billing-1** (`poll P1, gets #48213`): billing-1 reads Ravi's OrderPlaced and creates his invoice.
11. **P2 leader** → **billing-2** (`poll P2`): Work runs in parallel across partitions.
12. **billing-1** → **P1 leader** (`commit offset 657`): After the invoice is saved, billing-1 records "next read 657".
13. **P0 leader** → **analytics-1** (`same events, own copy`): The analytics team reads the same events in its own group for the "orders per minute" dashboard. Billing is not affected.
14. **billing-2** (`billing-2 crashes`): billing-2 runs out of memory at 9:05 PM.
15. **P2 leader** → **billing-1** (`rebalance: billing-1 takes P2`): billing-1 picks up P2 from billing-2's last committed offset. No invoice is skipped.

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
