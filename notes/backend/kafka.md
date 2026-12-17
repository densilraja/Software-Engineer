# Apache Kafka

> **Goal:** understand Kafka's log-based design, partitions and consumer groups, delivery guarantees, and how to use it from Spring Boot in an event-driven system.

## 1. What Kafka is
A **distributed, durable, append-only commit log** used for event streaming: messaging between services, activity tracking, metrics/log pipelines, CDC, stream processing.

| Kafka | Traditional queue (RabbitMQ/SQS) |
|---|---|
| Messages retained by time/size, **replayable** | Deleted once consumed/acked |
| Consumers **pull** and track their own offsets | Broker pushes and tracks delivery |
| Many independent consumer groups read the same data | Competing consumers on one queue |
| Ordering per partition, massive throughput | Flexible routing, per-message acks, priorities |

## 2. Core concepts
| Term | Meaning |
|---|---|
| **Broker** | A Kafka server; a **cluster** has several |
| **Topic** | Named stream of records (`orders`) |
| **Partition** | Ordered, immutable log; the unit of parallelism and ordering |
| **Offset** | Position of a record within a partition |
| **Record** | key, value, headers, timestamp |
| **Producer** | Writes records to topics |
| **Consumer / consumer group** | Reads records; partitions are split among the group's members |
| **Replication factor** | Copies of each partition across brokers (usually 3) |
| **Leader / followers / ISR** | Leader handles reads/writes; followers replicate; ISR = in-sync replicas |
| **KRaft** | Built-in Raft metadata quorum (replaced ZooKeeper in Kafka 3.x/4.0) |

### Partitioning
- Partition = `hash(key) % numPartitions` (no key → sticky round-robin batches).
- **Same key → same partition → ordered.** Use the entity id (orderId, userId) as key.
- More partitions = more parallelism, but more open files, longer rebalances and leader elections. You can increase partitions later but it breaks key → partition mapping.

### Consumer groups
- Each partition is consumed by **exactly one consumer in a group** at a time. Max useful consumers = partitions.
- Different groups get **independent copies** of the stream (billing and analytics both read everything).
- **Rebalance** when members join/leave/crash (cooperative sticky assignment reduces disruption).
- **Consumer lag** = latest offset − committed offset; the key health metric.

## 3. Why Kafka is fast
Sequential disk writes, the OS **page cache**, **zero-copy** (`sendfile`) from disk to socket, batching and compression (lz4/zstd), and partitions spread load across brokers.

## 4. Durability and delivery guarantees
### Producer settings
| Setting | Effect |
|---|---|
| `acks=0` | Fire and forget |
| `acks=1` | Leader wrote it (lost if leader dies before replication) |
| `acks=all` + `min.insync.replicas=2` | Written to all in-sync replicas: survives a broker loss |
| `enable.idempotence=true` (default in 3.x) | No duplicates from producer retries, ordering kept |
| `retries`, `delivery.timeout.ms`, `linger.ms`, `batch.size` | Reliability vs latency/throughput tuning |

### Semantics
| Semantics | How |
|---|---|
| At-most-once | Commit offset **before** processing (may lose) |
| **At-least-once** (common) | Process, **then** commit (may duplicate → idempotent consumers) |
| Exactly-once | Idempotent producer + **transactions** (read-process-write within Kafka, `isolation.level=read_committed`); end-to-end with external DBs needs idempotency/outbox |

## 5. Spring Boot example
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

## 6. Operations and ecosystem
- **Retention:** `retention.ms` (e.g. 7 days) or size; **log compaction** keeps only the latest value per key (changelogs, state).
- **Schema Registry** with Avro/Protobuf/JSON Schema for compatible evolution.
- **Kafka Connect:** source/sink connectors (Debezium CDC from Postgres/MySQL, S3 sink, Elasticsearch sink).
- **Kafka Streams / ksqlDB / Flink:** stateful stream processing (joins, windows, aggregations).
- Monitor: consumer lag, under-replicated partitions, request latency, disk usage.
- Managed: Confluent Cloud, AWS MSK, Aiven, Redpanda (Kafka-compatible).

```bash
kafka-topics.sh --create --topic orders --partitions 6 --replication-factor 3 --bootstrap-server localhost:9092
kafka-console-producer.sh --topic orders --bootstrap-server localhost:9092 --property parse.key=true --property key.separator=:
kafka-console-consumer.sh --topic orders --from-beginning --group debug --bootstrap-server localhost:9092
kafka-consumer-groups.sh --describe --group billing --bootstrap-server localhost:9092   # shows LAG
```

## 7. Design patterns with Kafka
Event notification · event-carried state transfer · **transactional outbox + CDC** · CQRS read models · event sourcing · saga choreography · dead-letter topics and retry topics · fan-out to many consumer groups.

## 8. Real-world workflow (matches the animation)
Producer hashes `orderId` to partition P1 → sends a batch to P1's leader → appended at the next offset → followers replicate → with `acks=all` the producer gets an ack once ISR has it. Consumer group *billing* splits partitions among its members; each polls, processes, then commits offsets. Group *analytics* reads the same records independently. If a consumer crashes, a rebalance moves its partitions to a survivor, which resumes from the last committed offset.

## 9. Interview questions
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
<details><summary>What is consumer lag and why does it grow?</summary>
The gap between the newest offset and the group's committed offset. It grows when consumers are slower than producers: slow processing, too few partitions/consumers, or rebalances.
</details>

## Resources
- kafka.apache.org/documentation, *Kafka: The Definitive Guide*, developer.confluent.io courses
