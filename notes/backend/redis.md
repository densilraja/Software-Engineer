# Redis

> **Level:** Beginner · use Redis correctly as a cache and as a data-structure server, and explain its performance, persistence, replication and clustering trade-offs.

## In one line

use Redis correctly as a cache and as a data-structure server, and explain its performance, persistence, replication and clustering trade-offs.

## Real-life analogy

Redis is a sticky-note pad stuck right on your monitor. Reading from your hard-drive database takes milliseconds; glancing at the sticky note takes microseconds.

## Why it exists

- **Without it:** Without **Redis**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** use Redis correctly as a cache and as a data-structure server, and explain its performance, persistence, replication and clustering trade-offs.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Client** → **App server** (`GET /product/7`): A read request.
2. **App server** → **Redis primary** (`GET product:7`): Check the cache first.
3. **Redis primary** → **App server** (`(nil) miss`): Cache miss.
4. **App server** → **Database** (`SELECT … id=7`): Fall back to the database.
5. **Database** → **App server** (`row`): Data returned.
6. **App server** → **Redis primary** (`SET product:7 … EX 600`): Store with a TTL so stale data expires.

## Small example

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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### 6. Transactions, scripts and locks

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

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- Because it's single-threaded, one slow command (`KEYS *`, huge `SMEMBERS`, big Lua scripts) blocks everyone. Use `SCAN`.
- **Sentinel:** monitors, elects a new primary on failure, tells clients the new address. HA without sharding.
- Skipping the basics of **Redis** and jumping straight into advanced tuning before measuring.

## Interview corner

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

## Quick revision

- **What it is:** use Redis correctly as a cache and as a data-structure server, and explain its performance, persistence, replication and clustering trade-offs.
- In-memory **data-structure store**: cache, session store, rate limiter, leaderboard, queue, pub/sub, distributed lock.
- **Fast** because: data in RAM, efficient data structures, and a **single-threaded event loop** for commands (no lock contention; I/O threads help since 6.0). Each command is **atomic**.
- Sub-millisecond latency, ~100k+ ops/sec per instance.
- Because it's single-threaded, one slow command (`KEYS *`, huge `SMEMBERS`, big Lua scripts) blocks everyone. Use `SCAN`.

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
