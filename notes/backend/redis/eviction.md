# Expiry & Eviction

> Two different mechanisms free memory: **expiry** removes keys whose **TTL** ran out; **eviction** removes keys (even without TTL) when Redis hits **maxmemory**, according to a policy.

## Expiry
```bash
SET session:abc "…" EX 1800
EXPIRE cart:42 3600
TTL cart:42          # seconds left, -1 = no TTL, -2 = gone
PERSIST cart:42      # remove TTL
```
How expired keys are removed:
- **Lazy**: checked when accessed — expired → deleted and treated as missing.
- **Active**: a background cycle samples keys with TTLs ~10×/sec and deletes expired ones.
So memory isn't freed exactly at expiry time, but reads never return expired data.

## maxmemory & policies
```
maxmemory 4gb
maxmemory-policy allkeys-lfu
```
| Policy | Evicts |
|---|---|
| `noeviction` | Nothing — writes fail with OOM error (good for data you can't lose, e.g. queues) |
| `allkeys-lru` | Least recently used, any key (classic cache) |
| `allkeys-lfu` | Least frequently used (better for skewed hot keys) |
| `volatile-lru` / `volatile-lfu` | Only keys with a TTL |
| `volatile-ttl` | Keys with the shortest TTL left |
| `allkeys-random` / `volatile-random` | Random |

Redis uses **approximated LRU/LFU**: it samples a few keys (`maxmemory-samples 5`) and evicts the best candidate — cheap and close to true LRU.

## Sizing tips
- Leave headroom (~25%) for fragmentation, replication buffers, and fork copy-on-write during persistence.
- `INFO memory` → `used_memory`, `mem_fragmentation_ratio`.
- `MEMORY USAGE key`, `redis-cli --bigkeys` to find large keys.
- Use hashes for many small fields (compact encoding).

## Interview questions
<details><summary>What happens when Redis is full?</summary>Depends on maxmemory-policy: with noeviction writes return errors; with an LRU/LFU policy Redis evicts keys to make room.</details>
<details><summary>Expiry vs eviction?</summary>Expiry removes keys whose TTL elapsed (lazy + active); eviction removes keys under memory pressure according to policy, regardless of TTL for allkeys-* policies.</details>

## Quick recap
TTL = planned removal (lazy + sampling). maxmemory policy = what to drop when full. Caches: allkeys-lru/lfu; queues/data: noeviction.
