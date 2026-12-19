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

**Process**

1. **customers** → **join** (`latest tier per customer`): A KTable keeps each customer's current tier. Ravi is Gold.
2. **order-events** → **join** (`PAID ₹598 (Ravi)`): Ravi's paid order arrives.
3. **join** → **1-min window sum** (`Gold, ₹598`): The order is enriched with his tier and grouped by tier.
4. **1-min window sum** → **RocksDB store** (`add to 21:01 window`): The running sum lives in a local RocksDB store, backed up to a changelog topic.
5. **1-min window sum** → **revenue-per-minute** (`Gold 21:01 = ₹18,450`): The ops dashboard updates every few seconds.

**Instance failover**

6. **1-min window sum** (`instance crashes`): The pod running these tasks dies.
7. **RocksDB store** → **1-min window sum** (`rebuild state from changelog`): Another instance takes over and restores the running sums from the changelog topic.
8. **1-min window sum** → **revenue-per-minute** (`continue, no double counting`): exactly_once_v2 ties state, output and offsets together, so ₹598 is counted once.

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
