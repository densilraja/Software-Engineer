# Caching Strategies

> A cache keeps frequently used data in fast storage (memory) to cut latency and load on slower systems. The hard parts are **what** to cache, **how** reads/writes interact with the source of truth, and **invalidation**.

## Where caches live
Browser → CDN → API gateway → app in-process (Caffeine) → distributed (Redis/Memcached) → database buffer pool → OS page cache.

## Read/write patterns
| Pattern | How | Pros | Cons |
|---|---|---|---|
| **Cache-aside** (lazy) | App reads cache; on miss reads DB and populates | Simple, only hot data cached | First request slow, possible stale data |
| **Read-through** | Cache library loads from DB on miss | Cleaner app code | Needs cache-provider support |
| **Write-through** | Write cache and DB synchronously | Cache always fresh | Slower writes, caches unused data |
| **Write-behind (back)** | Write cache, flush to DB async | Very fast writes | Data loss risk, complexity |
| **Write-around** | Write DB only; cache on later read | Avoids caching write-once data | First read misses |

```java
Product get(long id) {
  Product p = redis.get("product:" + id);
  if (p != null) return p;                         // hit
  p = repo.findById(id).orElseThrow();             // miss → DB
  redis.set("product:" + id, p, Duration.ofMinutes(10));
  return p;
}
void update(Product p) { repo.save(p); redis.del("product:" + p.id()); }   // invalidate after write
```

## Invalidation and freshness
- **TTL** on everything (with jitter so keys don't expire together).
- Delete on write (preferred over updating the cache, avoids races).
- Event-driven invalidation (CDC/Kafka) across services.
- Versioned keys (`product:42:v7`).

## Failure modes
| Problem | Fix |
|---|---|
| **Cache stampede** (hot key expires, thousands hit DB) | Request coalescing/locking, early refresh, stale-while-revalidate |
| **Penetration** (requests for non-existent keys) | Cache negative results briefly, Bloom filter |
| **Avalanche** (many keys expire together / cache down) | TTL jitter, replicas, circuit breaker to DB |
| Hot key | Local L1 cache, key replication |
| Inconsistency | Short TTLs, delete-on-write, accept eventual consistency |

## Eviction policies
LRU (most common), LFU, FIFO, TTL-based; Redis `allkeys-lru`, `volatile-ttl`, etc.

## Interview questions
<details><summary>Cache-aside vs write-through?</summary>Cache-aside loads on read misses and invalidates on writes; write-through updates the cache on every write so reads are always fresh but writes are slower.</details>
<details><summary>How do you prevent a cache stampede?</summary>Let one request rebuild the value (mutex/single-flight) while others wait or get stale data; refresh hot keys before expiry; add TTL jitter.</details>
<details><summary>Why delete instead of update the cache on writes?</summary>Concurrent updates can write an older value last; deleting forces the next read to load the latest from the database.</details>

## Quick recap
- Cache-aside + TTL + delete-on-write covers most needs.
- Plan for stampede, penetration and avalanche.
- Measure hit ratio and latency.
