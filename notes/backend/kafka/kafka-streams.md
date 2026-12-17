# Kafka Streams

> **Kafka Streams** is a Java library (not a cluster) for processing topics: filter, map, aggregate, join and window, with fault-tolerant **local state stores** backed by changelog topics. Scale by running more app instances.

## Core abstractions
| Abstraction | Meaning |
|---|---|
| **KStream** | Every record is an event (insert) |
| **KTable** | Latest value per key (upsert) — a changelog view |
| **GlobalKTable** | Full copy of a table on every instance (small lookups) |
| **State store** | RocksDB on local disk + changelog topic for recovery |

## Example: revenue per minute + enrich with customer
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
p.put(StreamsConfig.APPLICATION_ID_CONFIG, "revenue-app");
p.put(StreamsConfig.PROCESSING_GUARANTEE_CONFIG, StreamsConfig.EXACTLY_ONCE_V2);
new KafkaStreams(b.build(), p).start();
```

## How it scales
- Topology split into **tasks**, one per input partition.
- Tasks are spread across instances (consumer group protocol).
- Re-keying (`selectKey` + `groupBy`) writes to an internal **repartition topic** so records with the same key meet in one task.
- If an instance dies, its tasks move; state is restored from changelog topics (standby replicas speed this up).

## Windows
Tumbling, hopping, sliding, session. Event time from record timestamps; late records accepted within the grace period.

## Interactive queries
Read state stores directly through a REST endpoint on the app ("current revenue for gold tier").

## Alternatives
Apache Flink (separate cluster, very powerful), ksqlDB (SQL over Kafka Streams), Spark Structured Streaming.

## Interview questions
<details><summary>KStream vs KTable?</summary>KStream treats each record as an independent event; KTable treats records as updates and holds the latest value per key.</details>
<details><summary>How is state fault tolerant?</summary>Each local RocksDB store is backed by a compacted changelog topic; a replacement instance replays it to rebuild the state.</details>

## Quick recap
Library, not cluster. KStream events, KTable state, windows and joins; tasks per partition; state stores + changelogs; exactly_once_v2.
