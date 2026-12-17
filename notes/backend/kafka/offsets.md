# Offsets & Commits

> Each record in a partition has an **offset**. A consumer group stores its progress as **committed offsets** in the internal `__consumer_offsets` topic. After a restart or rebalance, consumption resumes from the committed offset.

## Positions
```
partition 0:  0 1 2 3 4 5 6 7 8 9
                      ^committed=4    ^log-end=10
lag = log-end-offset − committed-offset = 6
```
The committed offset is the **next** record to read.

## Auto vs manual commit
| Mode | How | Risk |
|---|---|---|
| Auto (`enable.auto.commit=true`) | Commits periodically during `poll()` | Crash after commit but before processing → **lost**; crash before commit → **duplicates** |
| Manual sync | `commitSync()` after processing | At-least-once; slower |
| Manual async | `commitAsync()` | Faster; failures not retried |

Spring Kafka default: commits after the listener returns (`AckMode.BATCH`); `MANUAL` lets you call `ack.acknowledge()`.

```java
while (true) {
    var records = consumer.poll(Duration.ofMillis(500));
    for (var r : records) process(r);   // must be idempotent
    consumer.commitSync();              // at-least-once
}
```

## Starting point
`auto.offset.reset`: `earliest` (read from beginning) or `latest` (only new) — used only when the group has no committed offset.

## Replay
```bash
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --group billing \
  --topic orders --reset-offsets --to-datetime 2026-12-17T00:00:00.000 --execute
kafka-consumer-groups.sh --describe --group billing --bootstrap-server localhost:9092   # lag per partition
```
Reset only while the group is stopped.

## Monitoring lag
Consumer lag is the key health metric: Burrow, kafka-exporter → Prometheus, KEDA scaling on lag.

## Interview questions
<details><summary>How do you get at-least-once processing?</summary>Disable auto-commit, process records, then commit; make processing idempotent to handle redeliveries after a crash.</details>
<details><summary>What is consumer lag?</summary>The difference between the partition's latest offset and the group's committed offset — how far behind the consumers are.</details>

## Quick recap
Committed offset = next to read. Commit after processing for at-least-once. Lag = health. Reset offsets to replay.
