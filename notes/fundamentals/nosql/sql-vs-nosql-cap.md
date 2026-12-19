# SQL vs NoSQL & CAP Theorem

> **Level:** Beginner · CAP states that during a network Partition (P), a distributed store must choose Consistency (C) or Availability (A).

## In one line

CAP states that during a network Partition (P), a distributed store must choose Consistency (C) or Availability (A).

## Real-life analogy

Imagine two railway ticket counters whose phone line breaks (Partition). Either counter 2 stops selling tickets so it never double-books (Consistent), or it keeps selling and sorts out any clash later (Available).

## Why it exists

- **Without it:** Without **SQL vs NoSQL & CAP Theorem**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** CAP states that during a network Partition (P), a distributed store must choose Consistency (C) or Availability (A).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Partition (CP)**

1. **Client** → **Node 1** (`write x=2`): Link between Node 1 and Node 2 is severed.
2. **Node 1** → **Node 2** (`sync failed!`): Node 1 cannot replicate x=2 to Node 2.
3. **Node 2** (`reject read (503)`): CP refuses stale reads to protect consistency.

**Partition (AP)**

4. **Node 2** (`return stale x=1`): AP stays available and serves x=1 until the partition heals.

## Small example

```text
Quorum formula (leaderless, e.g. Cassandra/DynamoDB):
W + R > N  ==> strong consistency (read sees latest write)
Example: N=3 replicas, W=2, R=2  (2 + 2 > 3)
```

**Expected output:** Runs cleanly and confirms the expected behaviour for SQL vs NoSQL & CAP Theorem.

## Real project use

In a **modern e-commerce or chat app**, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly.

## Common mistakes

- Skipping the basics of **SQL vs NoSQL & CAP Theorem** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **SQL vs NoSQL & CAP Theorem** locally.
- Copying a snippet from the internet without checking how **SQL vs NoSQL & CAP Theorem** behaves under real production load.

## Interview corner

<details><summary>What does BASE stand for?</summary>
Basically Available (system responds), Soft state (state may change over time without input), Eventual consistency (replicas converge once writes stop).
</details>

<details><summary>Explain SQL vs NoSQL & CAP Theorem in simple words.</summary>
CAP states that during a network Partition (P), a distributed store must choose Consistency (C) or Availability (A). Think of it like this: Imagine two railway ticket counters whose phone line breaks (Partition).
</details>

<details><summary>When would you use SQL vs NoSQL & CAP Theorem in a real backend project?</summary>
In a modern e-commerce or chat app, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** CAP states that during a network Partition (P), a distributed store must choose Consistency (C) or Availability (A).
- CAP: during Partition, pick C or A.
- PACELC: Else (normal ops), pick Latency or Consistency.
- Quorum: W + R > N gives strong consistency.
- **CP** (refuse writes/reads on minority side): etcd, ZooKeeper, HBase, MongoDB (default).

<details><summary>Quick comparison table (extra reference)</summary>

| Dimension | SQL (Postgres, MySQL) | NoSQL (Mongo, Cassandra, Redis) |
|---|---|---|
| Schema | Fixed (schema-on-write) | Flexible (schema-on-read) |
| Scaling | Primarily vertical + read replicas | Primarily horizontal (sharding) |
| Joins | Rich, ad-hoc | Rare / avoided |
| Guarantees | ACID | BASE (or tunable / single-doc ACID) |

</details>
