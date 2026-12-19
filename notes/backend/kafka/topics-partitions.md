# Topics & Partitions

> **Level:** Beginner · A topic is split into partitions.

## In one line

A topic is split into partitions.

## Real-life analogy

Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the other keeps serving customers.

## Why it exists

- **Without it:** Without **Topics & Partitions**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A topic is split into partitions.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Keyed by order id**

1. **order-service** → **orders-2** (`#48213: PLACED`): hash(48213) % 3 = 2, so partition 2.
2. **order-service** → **orders-0** (`#48214: PLACED`): Priya's order hashes to partition 0.
3. **order-service** → **orders-2** (`#48213: PAID`): Same key, same partition, appended after PLACED.
4. **order-service** → **orders-2** (`#48213: OUT_FOR_DELIVERY`): Still partition 2.
5. **orders-2** → **tracking-service** (`read in offset order`): The tracking screen moves PLACED, PAID, OUT_FOR_DELIVERY, never backwards.

**Adding a partition later**

6. **order-service** (`partitions 3 to 4`): The team adds a partition for more throughput. hash % 4 is different from hash % 3.
7. **order-service** → **orders-1** (`#48213: DELIVERED to a new partition`): The DELIVERED event may now land in another partition and be read before OUT_FOR_DELIVERY.

## Small example

```bash
# Minimal example: Topics & Partitions
kafka-topics.sh --bootstrap-server localhost:9092 --create \
  --topic orders --partitions 12 --replication-factor 3 \
  --config min.insync.replicas=2 --config retention.ms=604800000
kafka-topics.sh --describe --topic orders --bootstrap-server localhost:9092
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Partitioning

```
partition = murmur2(keyBytes) % numPartitions      # default for keyed records
```
- Key `order-1001` → always partition 2 → all events for that order are ordered.
- No key → **sticky partitioner** fills a batch for one partition, then switches (good batching, spreads load).

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Topics & Partitions** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Topics & Partitions** locally.
- Copying a snippet from the internet without checking how **Topics & Partitions** behaves under real production load.

## Interview corner

<details><summary>How does Kafka guarantee ordering?</summary>
Within a partition only. Records with the same key land in the same partition, so per-key ordering holds (with idempotent producers to keep order during retries).
</details>

<details><summary>What happens if you increase partitions?</summary>
New records for a key may go to a different partition, so ordering per key breaks across the change; consumers rebalance to pick up new partitions.
</details>

<details><summary>Explain Topics & Partitions in simple words.</summary>
A topic is split into partitions. Think of it like this: Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the other keeps serving customers.
</details>

## Quick revision

- **What it is:** A topic is split into partitions.
- Key `order-1001` → always partition 2 → all events for that order are ordered.
- No key → **sticky partitioner** fills a batch for one partition, then switches (good batching, spreads load).
- Max consumer parallelism in one group = number of partitions.
- Target throughput ÷ per-partition throughput (e.g. 10 MB/s each) gives a minimum.
