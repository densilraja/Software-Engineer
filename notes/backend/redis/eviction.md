# Expiry & Eviction

> **Level:** Intermediate · Two different mechanisms free memory: expiry removes keys whose TTL ran out; eviction removes keys (even without TTL) when Redis hits maxmemory, according to a policy.

## In one line

Two different mechanisms free memory: expiry removes keys whose TTL ran out; eviction removes keys (even without TTL) when Redis hits maxmemory, according to a policy.

## Real-life analogy

Think of it like keeping your favourite spice jar right next to the stove instead of walking to the storeroom every time you cook. When the shelf is full, you put the least-used jar back.

## Why it exists

- **Without it:** Without **Expiry & Eviction**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Two different mechanisms free memory: expiry removes keys whose TTL ran out; eviction removes keys (even without TTL) when Redis hits maxmemory, according to a policy.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **App** → **Redis** (`SET session:abc … EX 1800`): A key with a TTL.
2. **App** → **Lazy expiry** (`GET after 30 min`): On access Redis checks the TTL…
3. **Lazy expiry** → **App** (`expired → nil (deleted)`): …deletes it and returns nil.
4. **Active cycle** → **Redis** (`delete expired keys nobody reads`): A background cycle samples keys with TTLs so memory is reclaimed even without access.
5. **App** → **Redis** (`SET new key`): Used_memory reaches maxmemory.
6. **Redis** → **allkeys-lfu** (`need space`): The eviction policy runs before the write.

## Small example

```bash
SET session:abc "…" EX 1800
EXPIRE cart:42 3600
TTL cart:42          # seconds left, -1 = no TTL, -2 = gone
PERSIST cart:42      # remove TTL
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### maxmemory & policies

```
maxmemory 4gb
maxmemory-policy allkeys-lfu
```
| Policy | Evicts |
|---|---|
| `noeviction` | Nothing: writes fail with OOM error (good for data you can't lose, e.g. queues) |
| `allkeys-lru` | Least recently used, any key (classic cache) |
| `allkeys-lfu` | Least frequently used (better for skewed hot keys) |
| `volatile-lru` / `volatile-lfu` | Only keys with a TTL |
| `volatile-ttl` | Keys with the shortest TTL left |
| `allkeys-random` / `volatile-random` | Random |

Redis uses **approximated LRU/LFU**: it samples a few keys (`maxmemory-samples 5`) and evicts the best candidate: cheap and close to true LRU.

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- Skipping the basics of **Expiry & Eviction** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Expiry & Eviction** locally.
- Copying a snippet from the internet without checking how **Expiry & Eviction** behaves under real production load.

## Interview corner

<details><summary>What happens when Redis is full?</summary>
Depends on maxmemory-policy: with noeviction writes return errors; with an LRU/LFU policy Redis evicts keys to make room.
</details>

<details><summary>Expiry vs eviction?</summary>
Expiry removes keys whose TTL elapsed (lazy + active); eviction removes keys under memory pressure according to policy, regardless of TTL for allkeys-* policies.
</details>

<details><summary>Explain Expiry & Eviction in simple words.</summary>
Two different mechanisms free memory: expiry removes keys whose TTL ran out; eviction removes keys (even without TTL) when Redis hits maxmemory, according to a policy.
</details>

## Quick revision

- **What it is:** Two different mechanisms free memory: expiry removes keys whose TTL ran out; eviction removes keys (even without TTL) when Redis hits maxmemory, according to a policy.
- **Lazy**: checked when accessed, expired → deleted and treated as missing.
- **Active**: a background cycle samples keys with TTLs ~10×/sec and deletes expired ones.
- Leave headroom (~25%) for fragmentation, replication buffers, and fork copy-on-write during persistence.
- `INFO memory` → `used_memory`, `mem_fragmentation_ratio`.

<details><summary>Quick comparison table (extra reference)</summary>

| Policy | Evicts |
|---|---|
| `noeviction` | Nothing: writes fail with OOM error (good for data you can't lose, e.g. queues) |
| `allkeys-lru` | Least recently used, any key (classic cache) |
| `allkeys-lfu` | Least frequently used (better for skewed hot keys) |
| `volatile-lru` / `volatile-lfu` | Only keys with a TTL |
| `volatile-ttl` | Keys with the shortest TTL left |
| `allkeys-random` / `volatile-random` | Random |

</details>
