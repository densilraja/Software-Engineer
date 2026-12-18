# Retention & Log Compaction

> **Level:** Intermediate · Kafka doesn't delete records when they're read.

## In one line

Kafka doesn't delete records when they're read.

## Real-life analogy

Think of Kafka like a high-speed airport luggage belt with multiple lanes: bags drop on fast and every flight crew picks up its own at its own pace.

## Why it exists

- **Without it:** Without **Retention & Log Compaction**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Kafka doesn't delete records when they're read.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Log cleaner** → **segment 1** (`older than retention.ms`): Whole closed segments past retention are deleted.
2. **segment 1** (`deleted`): Consumers further behind than 7 days lose this data.
3. **segment 2** (`kept`): Newer segments stay.
4. **active segment** (`never cleaned`): The active segment is only cleaned after it rolls.
5. **Log cleaner** → **k1=A k2=B k1=C k2=null** (`scan closed segments`): Cleanup.policy=compact
6. **k1=A k2=B k1=C k2=null** (`k1=A superseded by k1=C`): Older values for a key are dropped.

## Small example

```text
orders-3/
  00000000000000000000.log   (closed segment)
  00000000000001048576.log   (closed)
  00000000000002097152.log   (active — being written)
  *.index  *.timeindex
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Retention & Log Compaction.

## Hands-on: more code and commands

### Delete policy (default)

```
cleanup.policy=delete
retention.ms=604800000     # 7 days
retention.bytes=-1         # per partition, -1 = unlimited
```
Whole segments older than retention are dropped. Consumers more than 7 days behind lose data (offset reset kicks in).

**Tiered storage** (Kafka 3.6+, MSK, Confluent) moves old segments to S3 for long, cheap retention.

### Compaction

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

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Retention & Log Compaction** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Retention & Log Compaction** locally.
- Copying a snippet from the internet without checking how **Retention & Log Compaction** behaves under real production load.

## Interview corner

<details><summary>Retention vs compaction?</summary>
Retention deletes whole segments by age/size regardless of keys; compaction keeps the latest record per key indefinitely so a new consumer can rebuild current state.
</details>

<details><summary>How do you delete a key in a compacted topic?</summary>
Produce a tombstone (same key, null value); after compaction and delete.retention.ms it disappears.
</details>

<details><summary>Explain Retention & Log Compaction in simple words.</summary>
Kafka doesn't delete records when they're read. Think of it like this: Think of Kafka like a high-speed airport luggage belt with multiple lanes: bags drop on fast and every flight crew picks up its own at its own pace.
</details>

## Quick revision

- **What it is:** Kafka doesn't delete records when they're read.
- A record with `null` value is a **tombstone** → deletes the key.
- Ordering of remaining records and their offsets are preserved.
- Use for: current state per entity (customer profile, config), changelogs for Kafka Streams KTables, `__consumer_offsets`.
- **Watch out:** Skipping the basics of Retention & Log Compaction and jumping straight into advanced tuning before measuring.
