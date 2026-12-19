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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Write path**

1. **order-service** → **Broker 1** (`order #48213 at offset 500`): Writes go to the partition leader on broker 1.
2. **Broker 2** → **Broker 1** (`copies 500`): Broker 2 is in sync and has it.
3. **Broker 3** (`30 s behind, removed from ISR`): Broker 3 is slow (busy disk), so it is dropped from the in sync list and does not hold up acks.
4. **Broker 1** → **order-service** (`ack (2 copies >= min.insync 2)`): Two copies exist, so the order is acknowledged.
5. **Broker 1** → **billing** (`readable up to 500`): Billing only sees records that every in sync replica has.

**Leader fails**

6. **Broker 1** (`broker 1 down`): The machine hosting broker 1 fails.
7. **Controller** → **Broker 2** (`broker 2 becomes leader`): Only an in sync replica can lead. Broker 2 has offset 500, so Ravi's order is safe.
8. **order-service** → **Broker 2** (`refresh metadata, continue`): order-service switches to broker 2 within seconds.
9. **Broker 3** (`not allowed to lead`): Picking the lagging broker 3 would silently lose the last orders. Unclean election is off.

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

<details><summary>RF=3, min.insync=2, acks=all: what if two brokers die?</summary>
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
