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

**Cache aside read**

1. **Ravi's app** → **menu-service** (`GET /restaurants/101/menu`): Ravi opens Biryani House. 20,000 people open restaurant menus every minute at dinner time.
2. **menu-service** → **Redis primary** (`GET menu:101`): menu-service checks Redis first.
3. **Redis primary** → **menu-service** (`(nil) miss`): Nobody has opened this menu in the last 10 minutes.
4. **menu-service** → **MySQL** (`SELECT 84 items for restaurant 101`): MySQL builds the menu with prices and photos.
5. **MySQL** → **menu-service** (`rows`): Data comes back.
6. **menu-service** → **Redis primary** (`SET menu:101 ... EX 600`): Store it for 10 minutes so a price change shows up within that time at worst.
7. **menu-service** → **Ravi's app** (`200 in 45 ms`): The first visitor waits a little.
8. **Ravi's app** → **menu-service** (`GET same menu`): The next 3,000 people open the same restaurant.
9. **menu-service** → **Redis primary** (`GET menu:101`): Check Redis.
10. **Redis primary** → **menu-service** (`hit`): Served from memory.
11. **menu-service** → **Ravi's app** (`200 in 3 ms`): MySQL never sees these requests. When the restaurant edits a price, the app deletes menu:101 so the next read reloads it.

**Durability and failover**

12. **menu-service** → **Redis primary** (`INCR orders_today:101`): Counting today's orders for the restaurant dashboard.
13. **Redis primary** → **AOF / RDB** (`append to AOF`): Every write is logged and flushed to disk once a second.
14. **Redis primary** → **Replica** (`replicate`): A replica gets the same write stream.
15. **Redis primary** (`primary crashes`): The redis-1 VM dies at 9:10 PM.
16. **Sentinel** → **Replica** (`promote replica`): Sentinels agree it is down and promote the replica.
17. **Sentinel** → **menu-service** (`new primary address`): menu-service asks Sentinel and reconnects within seconds. Menus keep loading.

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
