# High-Level Design

> **Level:** Beginner · design systems that scale to millions of users.

## In one line

design systems that scale to millions of users.

## Real-life analogy

HLD is like city planning: deciding how many highways, water tanks, and power stations a city of 1 crore people needs.

## Why it exists

- **Without it:** Without **High-Level Design**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** design systems that scale to millions of users.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Write and async work**

1. **Users** → **Load balancer** (`POST /shorten`): A creator shortens the link to her new video.
2. **Load balancer** → **App server 2** (`least connections`): App server 2 is less busy, so it handles the write.
3. **App server 2** (`base62(next id) = aZ3k`): A unique id from a counter range becomes a short code.
4. **App server 2** → **DB primary** (`INSERT`): Writes go to the primary database.
5. **DB primary** → **Read replica** (`replicate`): Replicas copy it a few milliseconds later.
6. **App server 2** → **Queue** (`UrlCreated event`): Slow extras (preview image, analytics setup) go to a queue.
7. **App server 2** → **Users** (`201 sho.rt/aZ3k`): She gets her link in 30 ms.
8. **Queue** → **Analytics worker** (`consume`): Workers do the extras in the background.

**Read (the link goes viral)**

9. **Users** → **DNS + CDN** (`GET /aZ3k`): She tweets it. 50,000 people click in the first minute.
10. **DNS + CDN** → **Load balancer** (`forward`): DNS sends each user to the nearest edge, then to the load balancer.
11. **Load balancer** → **App server 1** (`round robin`): App servers keep no session state, so any server can answer.
12. **App server 1** → **Redis cache** (`GET aZ3k`): Try the cache first.
13. **Redis cache** → **App server 1** (`miss`): The very first click is a miss.
14. **App server 1** → **Read replica** (`SELECT long_url`): Read from a replica, not the busy primary.
15. **Read replica** → **App server 1** (`https://video...`): Found.
16. **App server 1** → **Redis cache** (`SET aZ3k TTL 24h`): Cache it.
17. **App server 1** → **Users** (`301 redirect`): The other 49,999 clicks are served from memory in about 1 ms.

**Server failure**

18. **App server 1** (`crash`): App server 1 runs out of memory.
19. **Load balancer** → **App server 1** (`health check fails`): 3 failed checks in a row.
20. **Load balancer** (`remove from pool`): No more traffic goes to it.
21. **Users** → **Load balancer** (`GET /aZ3k`): Clicks keep coming.
22. **Load balancer** → **App server 2** (`all traffic`): Server 2 serves everyone while autoscaling starts a replacement.

## Small example

```bash
# Quick check command for High-Level Design
echo "Testing High-Level Design" # runs cleanly in your shell
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- **Fan-out on read** (pull at read time): cheap writes, slow reads.
- Skipping the basics of **High-Level Design** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **High-Level Design** locally.

## Interview corner

<details><summary>How do you scale a read-heavy system?</summary>
Caching at every layer (CDN, Redis), read replicas, denormalised read models, and horizontally scaled stateless app servers behind a load balancer.
</details>

<details><summary>How do you scale a write-heavy system?</summary>
Sharding by a well-distributed key, write-optimised stores (LSM trees: Cassandra), batching, async processing through a log like Kafka.
</details>

<details><summary>What is consistent hashing and why use it?</summary>
Keys and nodes are placed on a hash ring; each key belongs to the next node clockwise. Adding or removing a node only moves ~1/N of keys. Virtual nodes smooth out the distribution.
</details>

<details><summary>How do you avoid duplicate processing with at-least-once queues?</summary>
Idempotent consumers: dedupe by message/idempotency key in a store, use upserts, or conditional writes.
</details>

<details><summary>SQL or NoSQL for this design?</summary>
Decide from access patterns, consistency needs and scale. Default to SQL for relational data and transactions; use NoSQL for simple key access at huge scale, flexible schemas or massive writes.
</details>

## Quick revision

- **What it is:** design systems that scale to millions of users.
- **Vertical** (bigger machine): simple, has a ceiling and is a single point of failure.
- **Horizontal** (more machines): needs **stateless** services (sessions in Redis/JWT) and a load balancer.
- Algorithms: round robin, weighted, least connections, IP hash / consistent hashing (stickiness).
- **L4** (TCP) vs **L7** (HTTP: path routing, TLS termination).

<details><summary>Quick comparison table (extra reference)</summary>

| Quantity | Value |
|---|---|
| Seconds per day | ~86,400 ≈ 10⁵ |
| 1 M requests/day | ≈ 12 QPS |
| 100 M DAU × 10 req | 1 B/day ≈ 12k QPS avg, ~2–3× at peak |
| L1 cache ref | 1 ns |
| Main memory ref | 100 ns |
| SSD random read | 16–100 µs |
| Round trip within a datacenter | 0.5 ms |
| Disk seek (HDD) | 2–10 ms |
| Round trip across continents | 100–150 ms |

</details>
