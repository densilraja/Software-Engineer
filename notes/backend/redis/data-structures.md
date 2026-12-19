# Data Structures

> **Level:** Beginner · Redis is an in-memory data structure server: each key holds a typed value with its own O(1)/O(log n) commands.

## In one line

Redis is an in-memory data structure server: each key holds a typed value with its own O(1)/O(log n) commands.

## Real-life analogy

Think of Redis like a quick notepad on your desk: way faster than walking to the filing cabinet every single time.

## Why it exists

- **Without it:** Without **Data Structures**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Redis is an in-memory data structure server: each key holds a typed value with its own O(1)/O(log n) commands.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Queue: order SMS**

1. **food app backend** → **Redis** (`LPUSH jobs:sms {order 48213}`): A job to send Ravi's "order confirmed" SMS.
2. **Redis** → **List jobs:sms** (`O(1) push`): Fast no matter how long the list is.
3. **Worker** → **List jobs:sms** (`BRPOP jobs:sms`): The SMS worker waits for a job and takes it.

**Leaderboard: top restaurants**

4. **food app backend** → **Redis** (`ZINCRBY top_restaurants 1 biryani-house`): Each order adds a point.
5. **Redis** → **ZSet top_restaurants** (`re-sorted by score`): The set stays sorted automatically.
6. **food app backend** → **ZSet top_restaurants** (`ZRANGE 0 9 REV`): "Top 10 near you" loads instantly.

**Object: rider profile**

7. **food app backend** → **Redis** (`HSET rider:77 status on_trip`): Update one field of rider Arjun without rewriting the whole profile.
8. **Redis** → **Hash rider:77** (`compact encoding`): Small hashes use very little memory.

## Small example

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

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- Keep values small (< 100 KB); avoid "big keys" (a list with millions of items): they block the single thread on delete/read.
- Never use `KEYS *` in production; use `SCAN` cursor iteration.
- Skipping the basics of **Data Structures** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>How would you build a leaderboard?</summary>
A sorted set: ZINCRBY to add points, ZRANGE … REV for top N, ZREVRANK for a user's rank: all O(log n).
</details>

<details><summary>Why is Redis single-threaded yet fast?</summary>
Operations are in-memory and short, so the CPU isn't the bottleneck; a single thread avoids lock overhead and makes each command atomic. Network I/O can be multithreaded since Redis 6.
</details>

<details><summary>Explain Data Structures in simple words.</summary>
Redis is an in-memory data structure server: each key holds a typed value with its own O(1)/O(log n) commands. Think of it like this: Think of Redis like a quick notepad on your desk, way faster than walking to the filing cabinet every single time.
</details>

## Quick revision

- **What it is:** Redis is an in-memory data structure server: each key holds a typed value with its own O(1)/O(log n) commands.
- Namespaced keys: `service:entity:id[:field]` → `orders:cart:42`.
- Keep values small (< 100 KB); avoid "big keys" (a list with millions of items): they block the single thread on delete/read.
- Never use `KEYS *` in production; use `SCAN` cursor iteration.
- **Watch out:** Keep values small (< 100 KB); avoid "big keys" (a list with millions of items): they block the single thread on…

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
