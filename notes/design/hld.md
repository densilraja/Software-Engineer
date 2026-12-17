# High-Level Design (HLD) / System Design

> **Goal:** design systems that scale to millions of users. Know the building blocks, the trade-offs (CAP, consistency, latency vs cost), back-of-the-envelope maths, and a repeatable interview framework.

## 1. Interview framework (45 min)
1. **Requirements (5 min):** functional (what it does) and non-functional (scale, latency, availability, consistency, durability). Ask about read/write ratio.
2. **Estimation (5 min):** QPS, storage, bandwidth.
3. **API design:** key endpoints with request/response.
4. **Data model:** entities, SQL vs NoSQL, keys and indexes.
5. **High-level diagram:** client → LB → services → cache → DB → queue.
6. **Deep dive (15–20 min):** the hardest parts: hot keys, sharding, consistency, failure handling.
7. **Bottlenecks and trade-offs:** single points of failure, monitoring, what you'd do at 10× scale.

## 2. Back-of-the-envelope numbers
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

**Example (URL shortener):** 100 M new URLs/month ≈ 40 writes/s; reads 100:1 → 4k reads/s. 500 bytes × 100 M × 12 × 5 years ≈ 3 TB.

**Availability:** 99.9% = 8.76 h downtime/year; 99.99% = 52.6 min; 99.999% = 5.26 min. Components in series multiply availability (lower); redundancy in parallel raises it.

## 3. Building blocks
### Scaling
- **Vertical** (bigger machine): simple, has a ceiling and is a single point of failure.
- **Horizontal** (more machines): needs **stateless** services (sessions in Redis/JWT) and a load balancer.

### Load balancer
- Algorithms: round robin, weighted, least connections, IP hash / consistent hashing (stickiness).
- **L4** (TCP) vs **L7** (HTTP: path routing, TLS termination).
- Health checks remove dead nodes; run LBs redundantly (active-passive with a floating IP or managed cloud LB).

### Caching
| Layer | Examples |
|---|---|
| Client / browser | HTTP cache headers |
| CDN | Static assets, images, video |
| Application | Redis / Memcached |
| Database | Buffer pool, query cache |

| Strategy | How | Trade-off |
|---|---|---|
| Cache-aside (lazy) | App reads cache, on miss reads DB and fills cache | Most common; first read is slow; possible stale data |
| Read-through | Cache loads from DB itself | Simpler app code |
| Write-through | Write cache + DB synchronously | Consistent, slower writes |
| Write-behind | Write cache, flush to DB async | Fast writes, risk of loss |
| Write-around | Write DB only, cache on read | Avoids caching write-once data |

Eviction: **LRU**, LFU, TTL. Problems: **stampede** (many misses at once → lock/single-flight, early refresh), **penetration** (queries for non-existent keys → cache nulls, Bloom filter), **avalanche** (mass expiry → jitter TTLs), **hot key** (replicate key, local cache).

### Databases
- Replication: **leader–follower** (read scaling, failover), multi-leader, leaderless (quorum: W + R > N).
- **Sharding** by key: range (hot spots), hash (even, no ranges), directory-based. **Consistent hashing** with virtual nodes minimises data movement when nodes join/leave.
- Indexes, denormalization, read replicas, CQRS (separate read and write models).

### Asynchronous processing
- **Message queues** (SQS, RabbitMQ) for task distribution; **event logs** (Kafka) for streams and replay.
- Benefits: decoupling, spike absorption (load levelling), retries. Costs: eventual consistency, duplicates (make consumers **idempotent**), ordering issues.

### Others
- **CDN** (push vs pull), **object storage** (S3) for blobs, **search** (Elasticsearch), **API gateway**, **service discovery**, **rate limiter**, **distributed ID generator** (Snowflake: timestamp + machine id + sequence), **blob + metadata split**.

## 4. Consistency and the CAP theorem
- **CAP:** during a **P**artition you must choose **C**onsistency (refuse some requests) or **A**vailability (serve possibly stale data). Partitions are unavoidable in distributed systems, so it's really **CP vs AP**.
  - CP: HBase, ZooKeeper, etcd, MongoDB (default). AP: Cassandra, DynamoDB (default), DNS.
- **PACELC:** if Partition, A or C; **E**lse, **L**atency or **C**onsistency.
- Consistency models: strong (linearizable) → read-your-writes → monotonic reads → causal → **eventual**.
- Consensus: **Raft** / Paxos elect a leader and replicate a log (etcd, Kafka KRaft, Consul).
- Distributed transactions: **2PC** (blocking, coordinator SPOF) vs **Saga** (local transactions + compensations), **outbox pattern** for reliable events.

## 5. Reliability patterns
Redundancy across AZs/regions · health checks + auto-failover · timeouts on every call · retries with **exponential backoff + jitter** · **circuit breakers** · bulkheads · rate limiting and load shedding · graceful degradation · idempotency keys · backups + tested restores · observability (metrics, logs, traces) · chaos testing.

## 6. Classic designs (know at least these)
### URL shortener (matches the animation)
- API: `POST /urls {longUrl} → shortCode`, `GET /{code} → 301`.
- Key gen: base62 of a distributed counter / pre-generated key ranges per server (no collisions) or hash + collision check.
- Store: key-value (code → url), cache hot codes, read replicas; 301 (cacheable) vs 302 (track every click).
- Analytics via async events.

### News feed (Twitter/Instagram)
- **Fan-out on write** (push to followers' feed caches): fast reads, expensive for celebrities.
- **Fan-out on read** (pull at read time): cheap writes, slow reads.
- **Hybrid:** push for normal users, pull for celebrities at read time.

### Chat (WhatsApp)
WebSocket gateways hold connections; a session service maps user → gateway; messages stored (Cassandra, partitioned by conversation) and delivered; offline users get push notifications; delivery/read receipts as events; ordering per conversation via sequence numbers.

### Others to practise
Rate limiter · notification system · typeahead/autocomplete (trie + top-k cache) · web crawler · YouTube/Netflix (upload → transcode pipeline → CDN, adaptive bitrate) · Uber (geohash/quadtree for nearby drivers, location updates every few seconds) · ticket booking (seat locking with TTL, idempotent payments) · payment system (ledger, double-entry, exactly-once via idempotency) · distributed cache · Google Drive (chunking, dedupe, sync).

## 7. Interview questions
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

## Resources
- *Designing Data-Intensive Applications* (Kleppmann), *System Design Interview* vol. 1 & 2 (Alex Xu)
- github.com/donnemartin/system-design-primer, ByteByteGo
