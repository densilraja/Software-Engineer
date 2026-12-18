# Producers

> **Level:** Beginner · The producer batches records per partition, compresses them, sends them to the partition leader and waits for an ack.

## In one line

The producer batches records per partition, compresses them, sends them to the partition leader and waits for an ack.

## Real-life analogy

Think of it like a newspaper subscription. The publisher prints edition #42 once; every reader keeps their own bookmark (offset) of which page they read last.

## Why it exists

- **Without it:** Without **Producers**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The producer batches records per partition, compresses them, sends them to the partition leader and waits for an ack.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **send()** → **Accumulator** (`record (key, value)`): Serialized and assigned to a partition.
2. **Accumulator** (`linger 10 ms, fill batch`): Batching = fewer, bigger requests.
3. **Accumulator** → **Sender thread** (`ready batch`): Ready batch
4. **Sender thread** → **Leader** (`ProduceRequest (pid 7, seq 41)`): Idempotent producer tags batches with id + sequence.
5. **Leader** → **Follower** (`replicate`): Acks=all waits for all in-sync replicas.
6. **Leader** → **Follower** (`replicate`): Replicate

## Small example

```yaml
# Minimal example: Producers
spring.kafka.producer:
  acks: all
  properties: { enable.idempotence: true, linger.ms: 10, compression.type: lz4 }
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Spring Kafka example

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

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Producers** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Producers** locally.
- Copying a snippet from the internet without checking how **Producers** behaves under real production load.

## Interview corner

<details><summary>acks=1 vs acks=all?</summary>
acks=1 returns once the leader wrote it: lost if the leader dies before followers copy it. acks=all waits for all in-sync replicas (with min.insync.replicas ≥ 2 this survives a broker loss).
</details>

<details><summary>How does linger.ms improve throughput?</summary>
The producer waits briefly to fill larger batches, which compress better and need fewer requests, at a small latency cost.
</details>

<details><summary>Explain Producers in simple words.</summary>
The producer batches records per partition, compresses them, sends them to the partition leader and waits for an ack. Think of it like this: Think of it like a newspaper subscription.
</details>

## Quick revision

- **What it is:** The producer batches records per partition, compresses them, sends them to the partition leader and waits for an ack.
- **Watch out:** Skipping the basics of Producers and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `record (key, value)` and finishes at `duplicate seq → ignored, ack`.
- **Remember the analogy:** Think of it like a newspaper subscription.
- Practice **Producers** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Setting | Meaning | Typical |
|---|---|---|
| `acks` | `0` no wait, `1` leader wrote, `all` all in-sync replicas wrote | `all` |
| `enable.idempotence` | Broker de-duplicates retries using producer id + sequence | `true` (default since 3.0) |
| `retries` / `delivery.timeout.ms` | Retry transient errors until timeout | defaults (∞ / 120s) |
| `max.in.flight.requests.per.connection` | Parallel batches; ≤5 keeps order with idempotence | 5 |
| `batch.size` / `linger.ms` | Batch bytes / wait time to fill a batch | 64KB / 5–20ms |
| `compression.type` | lz4, zstd, snappy | `lz4`/`zstd` |

</details>
