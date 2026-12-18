# Replication & ISR

> **Level:** Advanced · Each partition is copied to replication.factor brokers.

## In one line

Each partition is copied to replication.factor brokers.

## Real-life analogy

Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the other keeps serving customers.

## Why it exists

- **Without it:** Without **Replication & ISR**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Each partition is copied to replication.factor brokers.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Producer** → **Broker 1** (`record @ offset 500`): Writes go to the leader.
2. **Broker 2** → **Broker 1** (`fetch → has 500`): In-sync follower copies it.
3. **Broker 3** (`30s behind → out of ISR`): Lagging replicas are dropped from the ISR, so they don't block acks.
4. **Broker 1** → **Producer** (`ack (ISR = {1,2} ≥ 2)`): Min.insync.replicas=2 satisfied.
5. **Broker 1** → **Consumer** (`high watermark = 500`): Consumers only see records replicated to all ISR members.
6. **Broker 1** (`broker 1 down`): Broker 1 down

## Small example

```text
replication.factor=3
min.insync.replicas=2      # topic/broker config
acks=all                   # producer
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Replication & ISR.

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Replication & ISR** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Replication & ISR** locally.
- Copying a snippet from the internet without checking how **Replication & ISR** behaves under real production load.

## Interview corner

<details><summary>What is the ISR?</summary>
The set of replicas (leader included) that are fully caught up with the leader within a time bound. acks=all waits for them, and only they can become leader cleanly.
</details>

<details><summary>RF=3, min.insync=2, acks=all — what if two brokers die?</summary>
Writes to affected partitions fail (not enough in-sync replicas) but no acknowledged data is lost; reads of committed data can continue from the remaining replica.
</details>

<details><summary>Explain Replication & ISR in simple words.</summary>
Each partition is copied to replication.factor brokers. Think of it like this: Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the other keeps serving customers.
</details>

## Quick revision

- **What it is:** Each partition is copied to replication.factor brokers.
- **Watch out:** Skipping the basics of Replication & ISR and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `record @ offset 500` and finishes at `not eligible (unclean election off)`.
- **Remember the analogy:** Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the…
- Practice **Replication & ISR** once with a small snippet before moving to the next lesson.
