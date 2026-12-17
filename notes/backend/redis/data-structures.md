# Data Structures

> Redis is an in-memory **data structure server**: each key holds a typed value with its own O(1)/O(log n) commands. Picking the right structure is most of Redis design.

## The core types
| Type | Commands | Use cases |
|---|---|---|
| **String** | `SET`, `GET`, `INCR`, `SETEX` | Cache entries, counters, flags, JSON blobs |
| **Hash** | `HSET`, `HGET`, `HINCRBY`, `HGETALL` | Objects (user:42 → name, email), per-field updates |
| **List** | `LPUSH`, `RPOP`, `BRPOP`, `LRANGE` | Queues, recent items, timelines |
| **Set** | `SADD`, `SISMEMBER`, `SINTER` | Unique visitors, tags, friends-in-common |
| **Sorted set** | `ZADD`, `ZINCRBY`, `ZRANGE … REV`, `ZRANGEBYSCORE` | Leaderboards, priority queues, sliding-window rate limits |
| **Bitmap** | `SETBIT`, `BITCOUNT` | Daily active users (1 bit per user id) |
| **HyperLogLog** | `PFADD`, `PFCOUNT` | Approximate unique counts in 12 KB (~0.81% error) |
| **Geo** | `GEOADD`, `GEOSEARCH` | "Stores within 5 km" |
| **Stream** | `XADD`, `XREADGROUP`, `XACK` | Durable event log with consumer groups |

## Examples
```bash
SET product:42 '{"name":"Milk","price":30}' EX 300
INCR page:views:home
HSET user:42 name "Asha" city "Chennai"
HINCRBY cart:42 sku-9 2
LPUSH jobs:email '{"to":"a@x.com"}'      # producer
BRPOP jobs:email 0                       # consumer blocks until a job arrives
ZADD leaderboard 1500 alice 1320 bob
ZINCRBY leaderboard 50 bob
ZRANGE leaderboard 0 9 REV WITHSCORES   # top 10
PFADD visitors:2026-12-17 user1 user2
PFCOUNT visitors:2026-12-17
```

## Key design
- Namespaced keys: `service:entity:id[:field]` → `orders:cart:42`.
- Keep values small (< 100 KB); avoid "big keys" (a list with millions of items) — they block the single thread on delete/read.
- Never use `KEYS *` in production; use `SCAN` cursor iteration.

## Why it's fast
In-memory, single-threaded command execution (no locks; I/O threads optional), efficient encodings (listpack for small hashes/sets), and non-blocking I/O with epoll.

## Interview questions
<details><summary>How would you build a leaderboard?</summary>A sorted set: ZINCRBY to add points, ZRANGE … REV for top N, ZREVRANK for a user's rank — all O(log n).</details>
<details><summary>Why is Redis single-threaded yet fast?</summary>Operations are in-memory and short, so the CPU isn't the bottleneck; a single thread avoids lock overhead and makes each command atomic. Network I/O can be multithreaded since Redis 6.</details>

## Quick recap
String for simple values, Hash for objects, List for queues, Set for uniqueness, Sorted Set for rankings, Streams for durable events.
