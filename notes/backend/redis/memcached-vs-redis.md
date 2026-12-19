# Memcached vs Redis

> **Level:** Intermediate · Both keep data in RAM for speed. Memcached does one job; Redis is a data structure server that also caches.

## In one line

Memcached is a simple, multi threaded key value cache for strings; Redis adds data types, persistence, replication, pub/sub, Lua and clustering.

## Real-life analogy

Memcached is a whiteboard: quick to write, quick to read, wiped when the power goes. Redis is a whiteboard with shelves, drawers, a backup camera and a copy in the next room.

## Why it exists

Both cut database load and latency. Picking the right one avoids running more than you need or missing a feature later.

## How it works

| Feature | Memcached | Redis |
| --- | --- | --- |
| Data types | strings (blobs) only | strings, hashes, lists, sets, sorted sets, streams, bitmaps, HyperLogLog, geo, JSON |
| Threads | multi threaded | mostly single threaded command execution (I/O threads optional) |
| Persistence | none | RDB snapshots, AOF |
| Replication / HA | none built in | replicas, Sentinel, Cluster |
| Scaling out | client side hashing across servers | Redis Cluster (16384 hash slots) |
| Eviction | LRU | several policies (allkeys-lru, volatile-ttl, LFU...) |
| Max value | 1 MB default | 512 MB |
| Extras | none | pub/sub, transactions, Lua, streams, locks, rate limiting |
| Managed on AWS | ElastiCache for Memcached | ElastiCache / MemoryDB for Redis or Valkey |

## Small example

```bash
# Memcached
sudo apt install -y memcached libmemcached-tools
printf "set greeting 0 60 5\r\nhello\r\nget greeting\r\nquit\r\n" | nc localhost 11211
# Redis
redis-cli SET greeting hello EX 60
redis-cli GET greeting
redis-cli ZADD leaderboard 100 alice 90 bob
```

## Hands-on: more code and commands

```bash
memcstat --servers=localhost        # stats
sudo nano /etc/memcached.conf       # -m 64 (MB), -l 127.0.0.1, -p 11211
redis-cli INFO memory
redis-cli CONFIG GET maxmemory-policy
```

Spring Boot: `spring.cache.type=redis` with spring-boot-starter-data-redis is first class. Memcached needs a third party client.

## Real project use

- Pick Memcached for a pure, large, multi threaded HTML or object cache where losing data is fine.
- Pick Redis when you also need sessions that survive restarts, rate limiting, leaderboards, queues, distributed locks or replication. Most teams default to Redis.

## Common mistakes

- Treating either as the source of truth.
- Using Memcached and later needing persistence or HA, which means a migration.

## Interview corner

<details><summary>When would you choose Memcached over Redis?</summary>

When you only need a simple string cache, values are small, you want to use many CPU cores on one big node, and losing the cache on restart is fine. For anything more, Redis.
</details>

## Quick revision

- Memcached: simple, multi threaded, strings, no persistence.
- Redis: data types, persistence, replication, cluster, pub/sub, Lua.
- Default to Redis unless you only need a plain cache.
