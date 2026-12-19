# Replication & Sentinel

> **Level:** Intermediate · A primary handles writes and streams them asynchronously to replicas, which serve reads and act as hot standbys.

## In one line

A primary handles writes and streams them asynchronously to replicas, which serve reads and act as hot standbys.

## Real-life analogy

Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the other keeps serving customers.

## Why it exists

- **Without it:** Without **Replication & Sentinel**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A primary handles writes and streams them asynchronously to replicas, which serve reads and act as hot standbys.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Replication**

1. **cart-service** → **Primary** (`HSET cart:ravi biryani 2`): Writes go to the primary.
2. **Primary** → **Replica 1** (`stream the write`): Replicas receive the change a moment later.
3. **Primary** → **Replica 2** (`stream the write`): Ravi already got OK before the replicas applied it.

**Failover**

4. **Primary** (`primary dies`): The primary's VM fails.
5. **Sentinels ×3** → **Primary** (`no reply for 5 s`): A quorum of Sentinels agree it is down.
6. **Sentinels ×3** → **Replica 1** (`REPLICAOF NO ONE`): The most up to date replica is promoted.
7. **Replica 2** → **Replica 1** (`follow new primary`): The other replica follows it.
8. **cart-service** → **Sentinels ×3** (`where is the primary?`): cart-service asks Sentinel.
9. **cart-service** → **Replica 1** (`writes resume`): Ravi's cart is there. A write from the last split second before the crash could be lost, because replication is async.

## Small example

```text
sentinel monitor mymaster 10.0.1.10 6379 2
sentinel down-after-milliseconds mymaster 5000
sentinel failover-timeout mymaster 60000
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Replication & Sentinel.

## Hands-on: more code and commands

### Replication

```
# on replica
replicaof 10.0.1.10 6379
```
1. Replica connects; primary runs a full sync (RDB snapshot + buffered writes).
2. Afterwards the primary streams every write command.
3. Reconnects after short outages use **partial resync** from the replication backlog.

Async ⇒ a write acknowledged by the primary can be lost if the primary dies before replicating. `WAIT 1 100` blocks until ≥1 replica acked (reduces, doesn't eliminate, loss). `min-replicas-to-write` refuses writes when replicas are missing.

Reads from replicas may be slightly stale (replication lag).

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- Skipping the basics of **Replication & Sentinel** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Replication & Sentinel** locally.
- Copying a snippet from the internet without checking how **Replication & Sentinel** behaves under real production load.

## Interview corner

<details><summary>Can Redis lose acknowledged writes on failover?</summary>
Yes. Replication is asynchronous, so writes not yet replicated are lost when a replica is promoted. WAIT and min-replicas-to-write narrow the window.
</details>

<details><summary>Why at least 3 Sentinels?</summary>
To reach a majority quorum and avoid split-brain decisions when one Sentinel or its network is down.
</details>

<details><summary>Explain Replication & Sentinel in simple words.</summary>
A primary handles writes and streams them asynchronously to replicas, which serve reads and act as hot standbys. Think of it like this: Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the other keeps serving customers.
</details>

## Quick revision

- **What it is:** A primary handles writes and streams them asynchronously to replicas, which serve reads and act as hot standbys.
- **Watch out:** Skipping the basics of Replication & Sentinel and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `SET cart:42 …` and finishes at `writes resume`.
- **Remember the analogy:** Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the…
- Practice **Replication & Sentinel** once with a small snippet before moving to the next lesson.
