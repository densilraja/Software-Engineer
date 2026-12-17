# Retention & Log Compaction

> Kafka doesn't delete records when they're read. Each partition is stored as **segment files**; old segments are removed by **retention** (time/size) or cleaned by **compaction** (keep only the latest record per key).

## Segments
```
orders-3/
  00000000000000000000.log   (closed segment)
  00000000000001048576.log   (closed)
  00000000000002097152.log   (active — being written)
  *.index  *.timeindex
```
Only closed segments are deleted/compacted. `segment.bytes` (1 GB) and `segment.ms` control rolling.

## Delete policy (default)
```
cleanup.policy=delete
retention.ms=604800000     # 7 days
retention.bytes=-1         # per partition, -1 = unlimited
```
Whole segments older than retention are dropped. Consumers more than 7 days behind lose data (offset reset kicks in).

**Tiered storage** (Kafka 3.6+, MSK, Confluent) moves old segments to S3 for long, cheap retention.

## Compaction
```
cleanup.policy=compact
```
Kafka keeps at least the **latest value for every key**:
```
before: k1=A  k2=B  k1=C  k3=D  k2=null(tombstone)
after:  k1=C  k3=D          (k2 removed after delete.retention.ms)
```
- A record with `null` value is a **tombstone** → deletes the key.
- Ordering of remaining records and their offsets are preserved.
- Use for: current state per entity (customer profile, config), changelogs for Kafka Streams KTables, `__consumer_offsets`.

`cleanup.policy=compact,delete` → compact and also drop very old data.

## Interview questions
<details><summary>Retention vs compaction?</summary>Retention deletes whole segments by age/size regardless of keys; compaction keeps the latest record per key indefinitely so a new consumer can rebuild current state.</details>
<details><summary>How do you delete a key in a compacted topic?</summary>Produce a tombstone (same key, null value); after compaction and delete.retention.ms it disappears.</details>

## Quick recap
Segments on disk; delete policy = time/size window; compact = latest per key, tombstones delete; tiered storage for long history.
