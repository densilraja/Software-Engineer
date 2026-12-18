# Redis Cluster

> **Level:** Advanced · Redis Cluster shards data across multiple primaries.

## In one line

Redis Cluster shards data across multiple primaries.

## Real-life analogy

Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the other keeps serving customers.

## Why it exists

- **Without it:** Without **Redis Cluster**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Redis Cluster shards data across multiple primaries.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Cluster client** (`CRC16(user:42) % 16384 = 12182`): Client computes the slot.
2. **Cluster client** → **Node C** (`GET user:42`): Its cached map says slot 12182 lives on C.
3. **Cluster client** → **Node A** (`GET order:7 (stale map)`): After a reshard the map may be outdated…
4. **Node A** → **Cluster client** (`-MOVED 8000 node B`): …the node redirects.
5. **Cluster client** → **Node B** (`retry on B, update map`): Retry on B, update map
6. **Cluster client** → **Node B** (`MGET cart:{42}:items cart:{42}:total`): Only {42} is hashed → same slot → multi-key op allowed.

## Small example

```text
slot = CRC16(key) mod 16384
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Redis Cluster.

## Hands-on: more code and commands

### Multi-key operations

Multi-key commands (MGET, transactions, Lua) only work when all keys are in the **same slot**. Use **hash tags**: only the part in `{}` is hashed.
```
cart:{42}:items     cart:{42}:total     → same slot
```
Don't put everything under one tag: that creates a hot shard.

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- Wrong node → `-MOVED 12182 10.0.1.12:6379` → client updates its map and retries.
- Skipping the basics of **Redis Cluster** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Redis Cluster** locally.

## Interview corner

<details><summary>Why 16384 slots and not consistent hashing?</summary>
Fixed slots make ownership explicit and easy to move in units; the slot map is small enough to gossip. Moving a slot moves only its keys.
</details>

<details><summary>What does MOVED mean?</summary>
The key's slot is served by another node; the client should update its slot cache and resend there.
</details>

<details><summary>Explain Redis Cluster in simple words.</summary>
Redis Cluster shards data across multiple primaries. Think of it like this: Think of a bank keeping identical copies of the ledger in two branches so if one branch has a power cut, the other keeps serving customers.
</details>

## Quick revision

- **What it is:** Redis Cluster shards data across multiple primaries.
- Smart clients (Lettuce, Jedis Cluster, redis-py cluster) cache the slot map (`CLUSTER SLOTS/SHARDS`) and send each command directly to the owner.
- Wrong node → `-MOVED 12182 10.0.1.12:6379` → client updates its map and retries.
- During resharding → `-ASK` → one-time redirect for a slot being migrated.
- **Watch out:** Wrong node → -MOVED 12182 10.0.1.12:6379 → client updates its map and retries.

<details><summary>Quick comparison table (extra reference)</summary>

| | Sentinel | Cluster |
|---|---|---|
| Data on | One primary (+ replicas) | Many primaries |
| Scales | Reads only | Reads and writes, memory |
| Multi-key ops | Any | Same slot only |
| DB numbers | 16 | Only DB 0 |

</details>
