# Kafka Streams

> **Level:** Advanced · Kafka Streams is a Java library (not a cluster) for processing topics: filter, map, aggregate, join and window, with fault-tolerant local state stores backed by changelog…

## In one line

Kafka Streams is a Java library (not a cluster) for processing topics: filter, map, aggregate, join and window, with fault-tolerant local state stores backed by changelog…

## Real-life analogy

Think of it like a newspaper subscription. The publisher prints edition #42 once; every reader keeps their own bookmark (offset) of which page they read last.

## Why it exists

- **Without it:** Without **Kafka Streams**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Kafka Streams is a Java library (not a cluster) for processing topics: filter, map, aggregate, join and window, with fault-tolerant local state stores backed by changelog…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **customers** → **join** (`latest customer per key`): A KTable holds the current value per key.
2. **orders** → **join** (`PAID order (cust 42)`): Each order event is enriched with the customer's tier.
3. **join** → **1-min window sum** (`gold, ₹499`): Re-keyed by tier (repartition topic) and grouped.
4. **1-min window sum** → **RocksDB store** (`update window sum`): State lives in a local RocksDB store, backed by a changelog topic.
5. **1-min window sum** → **revenue-per-minute** (`gold 12:01 → ₹18,450`): Results stream to an output topic.
6. **1-min window sum** (`instance crashes`): Instance crashes

## Small example

```java
StreamsBuilder b = new StreamsBuilder();
KStream<String, Order> orders = b.stream("orders");
KTable<String, Customer> customers = b.table("customers");

orders.filter((k, o) -> o.status() == Status.PAID)
      .selectKey((k, o) -> o.customerId())
      .join(customers, (o, c) -> new EnrichedOrder(o, c.tier()))       // stream-table join
      .groupBy((k, e) -> e.tier())
      .windowedBy(TimeWindows.ofSizeWithNoGrace(Duration.ofMinutes(1)))
      .aggregate(() -> 0L, (tier, e, sum) -> sum + e.amountPaise(), Materialized.as("revenue-store"))
      .toStream()
      .to("revenue-per-minute");

Properties p = new Properties();
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Kafka Streams** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Kafka Streams** locally.
- Copying a snippet from the internet without checking how **Kafka Streams** behaves under real production load.

## Interview corner

<details><summary>KStream vs KTable?</summary>
KStream treats each record as an independent event; KTable treats records as updates and holds the latest value per key.
</details>

<details><summary>How is state fault tolerant?</summary>
Each local RocksDB store is backed by a compacted changelog topic; a replacement instance replays it to rebuild the state.
</details>

<details><summary>Explain Kafka Streams in simple words.</summary>
Kafka Streams is a Java library (not a cluster) for processing topics: filter, map, aggregate, join and window, with fault-tolerant local state stores backed by changelog… Think of it like this: Think of it like a newspaper subscription.
</details>

## Quick revision

- **What it is:** Kafka Streams is a Java library (not a cluster) for processing topics: filter, map, aggregate, join and window, with fault-tolerant local state stores backed by changelog…
- Topology split into **tasks**, one per input partition.
- Tasks are spread across instances (consumer group protocol).
- Re-keying (`selectKey` + `groupBy`) writes to an internal **repartition topic** so records with the same key meet in one task.
- If an instance dies, its tasks move; state is restored from changelog topics (standby replicas speed this up).

<details><summary>Quick comparison table (extra reference)</summary>

| Abstraction | Meaning |
|---|---|
| **KStream** | Every record is an event (insert) |
| **KTable** | Latest value per key (upsert): a changelog view |
| **GlobalKTable** | Full copy of a table on every instance (small lookups) |
| **State store** | RocksDB on local disk + changelog topic for recovery |

</details>
