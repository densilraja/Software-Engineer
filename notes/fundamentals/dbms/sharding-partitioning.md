# Partitioning & Sharding

> **Partitioning** splits one large table into smaller pieces. When the pieces live on **different servers**, it's called **sharding**. It scales writes and storage beyond one machine, at the cost of cross-shard queries and operational complexity.

## Vertical vs horizontal
| | Vertical | Horizontal |
|---|---|---|
| Splits | Columns / tables (users vs orders DB) | Rows by a key |
| Example | Separate `blob` columns, service-per-DB | orders 0–1M on shard A, 1M–2M on shard B |

## Strategies
| Strategy | How | Pros | Cons |
|---|---|---|---|
| **Range** | Key ranges (dates, ids) | Range scans efficient | Hot spots (all new data in last range) |
| **Hash** | `hash(key) % N` | Even spread | Range queries hit all shards; resharding moves most data |
| **Consistent hashing** | Ring with virtual nodes | Adding a node moves ~1/N data | More complex |
| **Directory / lookup** | Table maps key → shard | Flexible, move tenants individually | Lookup service is critical |
| Geo | By region | Data residency, latency | Uneven sizes |

## Choosing a shard key
- High **cardinality** and even distribution.
- Matches the dominant **access pattern** so most queries hit one shard (e.g. `tenant_id`, `user_id`).
- Avoid monotonically increasing keys with range sharding.
- Related data co-located (orders and order_items by `customer_id`).

## Problems
| Problem | Mitigation |
|---|---|
| Cross-shard joins/queries | Denormalize, scatter-gather, analytics in a warehouse |
| Cross-shard transactions | Avoid by design; sagas |
| Global unique ids | Snowflake ids, UUIDv7 |
| Hot shard (celebrity user) | Split key, add salt, dedicated shard |
| Resharding | Consistent hashing, logical shards (many small shards mapped to fewer servers) |

## Table partitioning in one database
```sql
CREATE TABLE events (id bigint, created_at timestamptz, payload jsonb)
PARTITION BY RANGE (created_at);
CREATE TABLE events_2026_12 PARTITION OF events
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
```
Benefits: partition pruning, dropping old data instantly (`DROP TABLE events_2025_01`), smaller indexes.

## Real-world view
Most systems first scale with indexes, caching and read replicas. Sharding comes later, often via tools: Vitess (MySQL), Citus (PostgreSQL), or natively distributed databases (DynamoDB, Cassandra, CockroachDB, Spanner).

## More practice: partition maintenance
```sql
-- PostgreSQL declarative range partitioning by month
CREATE TABLE events (
  id BIGINT, user_id BIGINT, created_at TIMESTAMP NOT NULL, payload JSONB
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_12 PARTITION OF events FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
CREATE TABLE events_2027_01 PARTITION OF events FOR VALUES FROM ('2027-01-01') TO ('2027-02-01');
CREATE INDEX ON events (user_id);                    -- created on every partition

EXPLAIN SELECT * FROM events WHERE created_at >= '2026-12-15';   -- only events_2026_12 scanned (pruning)

ALTER TABLE events DETACH PARTITION events_2026_12;  -- archive old month instantly
DROP TABLE events_2026_12;                            -- vs a huge DELETE

-- hash partitioning
CREATE TABLE sessions (id UUID, user_id BIGINT) PARTITION BY HASH (user_id);
CREATE TABLE sessions_p0 PARTITION OF sessions FOR VALUES WITH (MODULUS 4, REMAINDER 0);

-- application-level shard routing (Java)
int shard = Math.floorMod(Long.hashCode(customerId), 4);
DataSource ds = shards.get(shard);
```

## Interview questions
<details><summary>Partitioning vs sharding?</summary>Partitioning splits data into parts; sharding is horizontal partitioning across multiple database servers.</details>
<details><summary>Why is hash(key) % N bad for adding servers?</summary>Changing N remaps almost every key; consistent hashing remaps only about 1/N.</details>
<details><summary>How do you pick a shard key?</summary>Even distribution, high cardinality, and alignment with the most common queries so they stay single-shard.</details>

## Quick recap
- Vertical vs horizontal; sharding = horizontal across servers.
- Range, hash, consistent hashing, directory.
- Shard key decides everything; avoid cross-shard work.
