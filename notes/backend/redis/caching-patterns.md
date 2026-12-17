# Caching Patterns

> Redis most often sits in front of a database to cut latency and load. The patterns differ in **who** writes the cache and **when**, and each has consistency trade-offs.

## Cache-aside (lazy loading) — most common
```java
public Product get(long id) {
    String key = "product:" + id;
    String cached = redis.get(key);
    if (cached != null) return json.read(cached, Product.class);   // hit
    Product p = repo.findById(id).orElseThrow();                    // miss → DB
    redis.setex(key, 300, json.write(p));                            // fill with TTL
    return p;
}

public void update(Product p) {
    repo.save(p);                     // 1. write DB
    redis.del("product:" + p.getId()); // 2. invalidate (don't update) the cache
}
```
Spring: `@Cacheable("products")`, `@CacheEvict`.

## Other patterns
| Pattern | Write path | Pros / cons |
|---|---|---|
| **Read-through** | Cache library loads from DB on miss | Simpler app code |
| **Write-through** | Write cache + DB synchronously | Cache always fresh, slower writes |
| **Write-behind** | Write cache, flush to DB async | Fast writes, risk of loss |
| **Refresh-ahead** | Refresh hot keys before expiry | No miss latency for hot keys |

## Problems & fixes
| Problem | What happens | Fix |
|---|---|---|
| **Stampede / dogpile** | Hot key expires, 1000 requests hit DB at once | Lock/single-flight on miss, early refresh, jittered TTLs |
| **Penetration** | Requests for IDs that don't exist always miss | Cache nulls briefly, Bloom filter |
| **Avalanche** | Many keys expire together / cache down | Randomize TTL, multiple layers, circuit breaker |
| **Stale data** | DB updated, cache not | Delete on write, short TTLs, CDC-based invalidation |
| **Race** | Reader refills old value after writer deletes | Delayed double delete, versioned values |

## What to cache
Read-heavy, expensive to compute, tolerant of slight staleness: product catalog, sessions, user profiles, computed feeds. Not: balances that must be exact.

## Interview questions
<details><summary>Why delete instead of update the cache on writes?</summary>Concurrent updates can write cache values in the wrong order; deleting is idempotent and the next read loads the fresh value.</details>
<details><summary>How do you prevent a cache stampede?</summary>Let only one request rebuild a key (lock with SET NX or in-process single-flight), serve stale while refreshing, and add jitter to TTLs.</details>

## Quick recap
Cache-aside + TTL + delete-on-write covers most cases. Watch stampede, penetration, avalanche and staleness.
