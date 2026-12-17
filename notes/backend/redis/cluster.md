# Redis Cluster

> **Redis Cluster** shards data across multiple primaries. The keyspace is split into **16,384 hash slots**; each primary owns a range, each has replicas, and clients are redirected to the right node.

## Slot mapping
```
slot = CRC16(key) mod 16384
```
3 primaries: A = 0–5460, B = 5461–10922, C = 10923–16383.

## Client routing
- Smart clients (Lettuce, Jedis Cluster, redis-py cluster) cache the slot map (`CLUSTER SLOTS/SHARDS`) and send each command directly to the owner.
- Wrong node → `-MOVED 12182 10.0.1.12:6379` → client updates its map and retries.
- During resharding → `-ASK` → one-time redirect for a slot being migrated.

## Multi-key operations
Multi-key commands (MGET, transactions, Lua) only work when all keys are in the **same slot**. Use **hash tags**: only the part in `{}` is hashed.
```
cart:{42}:items     cart:{42}:total     → same slot
```
Don't put everything under one tag — that creates a hot shard.

## Failover
Nodes gossip on a cluster bus. If a primary is unreachable by a majority of primaries, its replica is promoted. If a slot has no primary or replica, the cluster stops serving that slot (`cluster-require-full-coverage`).

## Scaling
Add a node → `redis-cli --cluster reshard` moves slots (key by key, online). Remove → move its slots away first.

## Cluster vs Sentinel
| | Sentinel | Cluster |
|---|---|---|
| Data on | One primary (+ replicas) | Many primaries |
| Scales | Reads only | Reads and writes, memory |
| Multi-key ops | Any | Same slot only |
| DB numbers | 16 | Only DB 0 |

## Interview questions
<details><summary>Why 16384 slots and not consistent hashing?</summary>Fixed slots make ownership explicit and easy to move in units; the slot map is small enough to gossip. Moving a slot moves only its keys.</details>
<details><summary>What does MOVED mean?</summary>The key's slot is served by another node; the client should update its slot cache and resend there.</details>

## Quick recap
16384 slots over primaries, CRC16 routing, MOVED/ASK redirects, hash tags for co-location, replicas for failover.
