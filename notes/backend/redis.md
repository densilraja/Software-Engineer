# Redis

> **Goal:** use Redis correctly as a cache and as a data-structure server, and explain its performance, persistence, replication and clustering trade-offs.

## 1. What Redis is
- In-memory **data-structure store**: cache, session store, rate limiter, leaderboard, queue, pub/sub, distributed lock.
- **Fast** because: data in RAM, efficient data structures, and a **single-threaded event loop** for commands (no lock contention; I/O threads help since 6.0). Each command is **atomic**.
- Sub-millisecond latency, ~100k+ ops/sec per instance.
- Because it's single-threaded, one slow command (`KEYS *`, huge `SMEMBERS`, big Lua scripts) blocks everyone. Use `SCAN`.

## 2. Data types and use cases
| Type | Commands | Use cases |
|---|---|---|
| **String** | `SET k v EX 60 NX`, `GET`, `INCR`, `MGET` | Cache values, counters, locks, rate limit counters |
| **Hash** | `HSET user:1 name A age 30`, `HGETALL`, `HINCRBY` | Objects, sessions |
| **List** | `LPUSH`, `RPOP`, `BRPOP`, `LRANGE` | Queues, recent items |
| **Set** | `SADD`, `SISMEMBER`, `SINTER` | Unique visitors, tags, mutual friends |
| **Sorted Set (ZSet)** | `ZADD lb 100 alice`, `ZREVRANGE lb 0 9 WITHSCORES`, `ZRANGEBYSCORE` | Leaderboards, sliding-window rate limits, priority queues, delayed jobs |
| **Bitmap** | `SETBIT`, `BITCOUNT` | Daily active users, feature flags per user id |
| **HyperLogLog** | `PFADD`, `PFCOUNT` | Approximate unique counts with 12 KB |
| **Geo** | `GEOADD`, `GEOSEARCH` | Nearby drivers/stores |
| **Stream** | `XADD`, `XREADGROUP`, `XACK` | Durable event log with consumer groups |
| **Pub/Sub** | `PUBLISH`, `SUBSCRIBE` | Fire-and-forget notifications (no persistence) |

## 3. Caching patterns
```java
// Cache-aside with Spring Data Redis
public Product get(long id) {
    String key = "product:" + id;
    Product cached = redis.opsForValue().get(key);
    if (cached != null) return cached;                       // hit
    Product p = repo.findById(id).orElseThrow();             // miss → DB
    redis.opsForValue().set(key, p, Duration.ofMinutes(10 + random.nextInt(5))); // TTL + jitter
    return p;
}

public void update(Product p) {
    repo.save(p);
    redis.delete("product:" + p.id());                       // invalidate, don't update
}
```
Or declaratively: `@Cacheable("products")`, `@CacheEvict`, with `spring-boot-starter-data-redis` + `@EnableCaching`.

| Problem | Fix |
|---|---|
| **Cache stampede** (hot key expires, thousands hit DB) | Mutex/single-flight on rebuild, early probabilistic refresh, never-expiring + background refresh |
| **Cache penetration** (keys that don't exist) | Cache empty results briefly, Bloom filter |
| **Cache avalanche** (many keys expire together) | Random TTL jitter, multi-level caching |
| **Hot key** | Local in-process cache (Caffeine) in front, key replication |
| **Big key** | Split it; avoid MB-sized values |
| **Stale data** | Short TTLs, delete-on-write, CDC-based invalidation |

## 4. Expiry and eviction
- `EXPIRE`, `TTL`. Expired keys are removed lazily (on access) and by an active sampling cycle.
- `maxmemory` + `maxmemory-policy`: `noeviction` (errors on write), `allkeys-lru` (typical for caches), `allkeys-lfu`, `volatile-lru` (only keys with TTL), `volatile-ttl`, random variants.

## 5. Persistence
| | RDB snapshot | AOF (append-only file) |
|---|---|---|
| How | `fork()` + write point-in-time dump periodically | Log every write; replay on restart |
| Data loss | Since last snapshot (minutes) | ~1 s with `appendfsync everysec` |
| File size / restart | Compact, fast restart | Larger, slower restart (rewritten/compacted in background) |

Use both for durability-sensitive data, or none for a pure cache. Redis is not a replacement for your primary database.

## 6. Transactions, scripts and locks
- `MULTI … EXEC` queues commands and runs them atomically (no rollback); `WATCH` adds optimistic locking.
- **Lua scripts** (`EVAL`) run atomically: perfect for check-and-set logic like rate limiters.
- **Pipelining** batches commands in one round trip.
- **Distributed lock:**
```text
SET lock:order:42 <uuid> NX PX 30000      # acquire only if absent, auto-expire
-- do work --
EVAL "if redis.call('get',KEYS[1])==ARGV[1] then return redis.call('del',KEYS[1]) else return 0 end" 1 lock:order:42 <uuid>
```
The value check stops you deleting someone else's lock after yours expired. For strict correctness, add fencing tokens; Redisson provides robust locks in Java.

## 7. High availability and scaling
- **Replication:** primary → replicas, asynchronous. Replicas serve reads (possibly stale).
- **Sentinel:** monitors, elects a new primary on failure, tells clients the new address. HA without sharding.
- **Redis Cluster:** shards data across nodes using **16,384 hash slots** (`CRC16(key) % 16384`), each primary has replicas, automatic failover. Multi-key ops need keys in the same slot: use **hash tags** `{user:1}:cart`, `{user:1}:profile`.
- Managed: AWS ElastiCache / MemoryDB, Redis Cloud. Valkey is the open-source fork.

## 8. Real-world workflow (matches the animation)
Cache-aside read: app checks Redis → miss → reads DB → writes key with TTL → next read is a 2 ms hit. Writes go to the DB then delete the key. Durability: every write is appended to AOF and streamed to replicas; when the primary dies, Sentinel promotes a replica and clients reconnect.

## 9. Interview questions
<details><summary>Why is Redis so fast if it's single-threaded?</summary>
In-memory data, O(1)/O(log n) structures, no locking overhead, and I/O multiplexing (epoll) handling thousands of connections in one event loop. The bottleneck is usually network, not CPU.
</details>
<details><summary>How would you build a leaderboard?</summary>
A sorted set: ZINCRBY to update scores, ZREVRANGE for top N, ZREVRANK for a user's rank, all O(log n).
</details>
<details><summary>Redis vs Memcached?</summary>
Memcached: simple multi-threaded string cache. Redis: rich data types, persistence, replication, clustering, Lua, streams.
</details>
<details><summary>How do you keep cache and DB consistent?</summary>
Write to DB, then delete the cache key (cache-aside), use TTLs as a safety net, and for stricter needs delayed double-delete or CDC-driven invalidation. Perfect consistency isn't possible without coordination.
</details>
<details><summary>What happens when Redis runs out of memory?</summary>
It follows maxmemory-policy: evict keys (LRU/LFU/TTL) or reject writes with noeviction.
</details>

## Resources
- redis.io/docs, *Redis in Action*, try.redis.io
