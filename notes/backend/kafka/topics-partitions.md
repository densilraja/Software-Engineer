# Topics & Partitions

> A topic is split into **partitions**. Each partition is an ordered log with increasing **offsets**. Records with the **same key go to the same partition**, so they stay in order. Partitions are how Kafka scales: more partitions = more parallel consumers.

## Partitioning
```
partition = murmur2(keyBytes) % numPartitions      # default for keyed records
```
- Key `order-1001` → always partition 2 → all events for that order are ordered.
- No key → **sticky partitioner** fills a batch for one partition, then switches (good batching, spreads load).

## Ordering guarantee
Only **within a partition**. There's no global order across partitions. Choose the key as "the thing whose events must stay ordered" (orderId, accountId).

## Creating a topic
```bash
kafka-topics.sh --bootstrap-server localhost:9092 --create \
  --topic orders --partitions 12 --replication-factor 3 \
  --config min.insync.replicas=2 --config retention.ms=604800000
kafka-topics.sh --describe --topic orders --bootstrap-server localhost:9092
```

## How many partitions?
- Max consumer parallelism in one group = number of partitions.
- Target throughput ÷ per-partition throughput (e.g. 10 MB/s each) gives a minimum.
- More partitions = more files, longer leader elections, more memory in clients.
- You can **add** partitions later but not remove them — and adding **changes key → partition mapping**, breaking per-key order for existing keys. Over-provision a little up front.

## Hot partitions
A very common key (one giant customer) overloads one partition. Fixes: better key, add a suffix (`customer-7#3`) when strict ordering isn't needed, or separate topic.

## Interview questions
<details><summary>How does Kafka guarantee ordering?</summary>Within a partition only. Records with the same key land in the same partition, so per-key ordering holds (with idempotent producers to keep order during retries).</details>
<details><summary>What happens if you increase partitions?</summary>New records for a key may go to a different partition, so ordering per key breaks across the change; consumers rebalance to pick up new partitions.</details>

## Quick recap
Partition = ordered log and unit of parallelism. Same key → same partition → ordered. Plan partition count early.
