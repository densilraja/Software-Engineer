# Producers

> The producer batches records per partition, compresses them, sends them to the partition leader and waits for an **ack**. Settings decide the trade-off between **throughput, latency and durability**.

## Send path
`send()` → serializer → partitioner → **record accumulator** (batch per partition) → sender thread → leader broker → ack → callback.

## Key settings
| Setting | Meaning | Typical |
|---|---|---|
| `acks` | `0` no wait, `1` leader wrote, `all` all in-sync replicas wrote | `all` |
| `enable.idempotence` | Broker de-duplicates retries using producer id + sequence | `true` (default since 3.0) |
| `retries` / `delivery.timeout.ms` | Retry transient errors until timeout | defaults (∞ / 120s) |
| `max.in.flight.requests.per.connection` | Parallel batches; ≤5 keeps order with idempotence | 5 |
| `batch.size` / `linger.ms` | Batch bytes / wait time to fill a batch | 64KB / 5–20ms |
| `compression.type` | lz4, zstd, snappy | `lz4`/`zstd` |

## Spring Kafka example
```java
@Service
class OrderEvents {
    private final KafkaTemplate<String, OrderCreated> kafka;
    OrderEvents(KafkaTemplate<String, OrderCreated> kafka) { this.kafka = kafka; }

    void publish(OrderCreated e) {
        kafka.send("orders", e.orderId(), e)               // key = orderId → ordering per order
             .whenComplete((res, ex) -> {
                 if (ex != null) log.error("send failed {}", e.orderId(), ex);
                 else log.info("sent to {}-{}@{}", res.getRecordMetadata().topic(),
                         res.getRecordMetadata().partition(), res.getRecordMetadata().offset());
             });
    }
}
```
```yaml
spring.kafka.producer:
  acks: all
  properties: { enable.idempotence: true, linger.ms: 10, compression.type: lz4 }
```

## Idempotence
Without it, a retry after a lost ack can write a **duplicate**. With it, each producer gets an id and per-partition sequence numbers; the broker drops duplicates and keeps order.

## Interview questions
<details><summary>acks=1 vs acks=all?</summary>acks=1 returns once the leader wrote it — lost if the leader dies before followers copy it. acks=all waits for all in-sync replicas (with min.insync.replicas ≥ 2 this survives a broker loss).</details>
<details><summary>How does linger.ms improve throughput?</summary>The producer waits briefly to fill larger batches, which compress better and need fewer requests, at a small latency cost.</details>

## Quick recap
Batch + compress + acks=all + idempotence = fast and safe. Key choice decides partition and ordering.
