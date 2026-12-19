# Offsets & Commits

> **Level:** Intermediate · Each record in a partition has an offset.

## In one line

Each record in a partition has an offset.

## Real-life analogy

Think of it like a newspaper subscription. The publisher prints edition #42 once; every reader keeps their own bookmark (offset) of which page they read last.

## Why it exists

- **Without it:** Without **Offsets & Commits**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Each record in a partition has an offset.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Normal**

1. **__consumer_offsets** → **sms-service** (`start at committed offset 4`): The bookmark says: next record to read is 4.
2. **order-events P0** → **sms-service** (`poll records 4..7`): Four new orders, including Ravi's.
3. **sms-service** → **Send SMS** (`send 4 SMS`): Each customer gets "Your order is confirmed".
4. **sms-service** → **__consumer_offsets** (`commitSync 8`): Only after sending does it move the bookmark.

**Replay after a bug**

5. **Ops** → **__consumer_offsets** (`reset to yesterday 6 PM`): Yesterday's SMS had a wrong ETA. With sms-service stopped, ops move the bookmark back.
6. **__consumer_offsets** → **sms-service** (`start at 0`): sms-service restarts from there.
7. **order-events P0** → **sms-service** (`re-read history`): Kafka never deleted the events, so the corrected messages can be resent.

**Crash before commit**

8. **order-events P0** → **sms-service** (`poll 8..9`): Two more orders.
9. **sms-service** → **Send SMS** (`send 2 SMS`): Both customers get their SMS.
10. **sms-service** (`crash before commit`): The pod dies before saving the bookmark.
11. **__consumer_offsets** → **sms-service** (`restart at 8 again`): Both customers get the SMS twice. That is at least once delivery. Dedupe by order id to avoid it.

## Small example

```java
while (true) {
    var records = consumer.poll(Duration.ofMillis(500));
    for (var r : records) process(r);   // must be idempotent
    consumer.commitSync();              // at-least-once
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Positions

```
partition 0:  0 1 2 3 4 5 6 7 8 9
                      ^committed=4    ^log-end=10
lag = log-end-offset − committed-offset = 6
```
The committed offset is the **next** record to read.

### Replay

```bash
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --group billing \
  --topic orders --reset-offsets --to-datetime 2026-12-17T00:00:00.000 --execute
kafka-consumer-groups.sh --describe --group billing --bootstrap-server localhost:9092   # lag per partition
```
Reset only while the group is stopped.

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Offsets & Commits** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Offsets & Commits** locally.
- Copying a snippet from the internet without checking how **Offsets & Commits** behaves under real production load.

## Interview corner

<details><summary>How do you get at-least-once processing?</summary>
Disable auto-commit, process records, then commit; make processing idempotent to handle redeliveries after a crash.
</details>

<details><summary>What is consumer lag?</summary>
The difference between the partition's latest offset and the group's committed offset: how far behind the consumers are.
</details>

<details><summary>Explain Offsets & Commits in simple words.</summary>
Each record in a partition has an offset. Think of it like this: Think of it like a newspaper subscription.
</details>

## Quick revision

- **What it is:** Each record in a partition has an offset.
- **Watch out:** Skipping the basics of Offsets & Commits and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `start at committed 4` and finishes at `restart at 8 again`.
- **Remember the analogy:** Think of it like a newspaper subscription.
- Practice **Offsets & Commits** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Mode | How | Risk |
|---|---|---|
| Auto (`enable.auto.commit=true`) | Commits periodically during `poll()` | Crash after commit but before processing → **lost**; crash before commit → **duplicates** |
| Manual sync | `commitSync()` after processing | At-least-once; slower |
| Manual async | `commitAsync()` | Faster; failures not retried |

</details>
