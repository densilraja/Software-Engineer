# Partitioning & Sharding

> **Level:** Advanced · Partitioning splits one large table into smaller pieces.

## In one line

Partitioning splits one large table into smaller pieces.

## Real-life analogy

Sharding is like splitting one massive 10-lakh voter register into ten smaller books: A–C on counter 1, D–F on counter 2, and so on.

## Why it exists

- **Without it:** Without **Partitioning & Sharding**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Partitioning splits one large table into smaller pieces.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Single-shard query**

1. **Order service** → **Shard router** (`orders of customer 4217`): The query includes the shard key.
2. **Shard router** (`hash(4217) % 3 = 1`): The router computes the shard deterministically.
3. **Shard router** → **Shard 1** (`SELECT … WHERE customer_id=4217`): Only one shard is touched: fast and scalable.
4. **Shard 1** → **Order service** (`rows`): Orders and order items are co-located by customer_id.

**Scatter-gather**

5. **Order service** → **Shard router** (`top 10 orders today (no shard key)`): The query can't be routed to a single shard.
6. **Shard router** → **Shard 0**, **Shard 1**, **Shard 2** (`fan out`): Every shard must be queried.
7. **Shard 0** → **Merge** (`local top 10`): Each shard returns its partial result.
8. **Shard 2** → **Merge** (`local top 10`): The slowest shard decides latency.
9. **Merge** → **Order service** (`global top 10`): Works, but costs N queries.

## Small example

```sql
-- Minimal example: Partitioning & Sharding
CREATE TABLE events (id bigint, created_at timestamptz, payload jsonb)
PARTITION BY RANGE (created_at);
CREATE TABLE events_2026_12 PARTITION OF events
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### More practice: partition maintenance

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

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Avoid monotonically increasing keys with range sharding.
- Shard key decides everything; avoid cross-shard work.
- Skipping the basics of **Partitioning & Sharding** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Partitioning vs sharding?</summary>
Partitioning splits data into parts; sharding is horizontal partitioning across multiple database servers.
</details>

<details><summary>Why is hash(key) % N bad for adding servers?</summary>
Changing N remaps almost every key; consistent hashing remaps only about 1/N.
</details>

<details><summary>How do you pick a shard key?</summary>
Even distribution, high cardinality, and alignment with the most common queries so they stay single-shard.
</details>

## Quick revision

- **What it is:** Partitioning splits one large table into smaller pieces.
- Vertical vs horizontal; sharding = horizontal across servers.
- Range, hash, consistent hashing, directory.
- Shard key decides everything; avoid cross-shard work.
- High **cardinality** and even distribution.

<details><summary>Quick comparison table (extra reference)</summary>

| | Vertical | Horizontal |
|---|---|---|
| Splits | Columns / tables (users vs orders DB) | Rows by a key |
| Example | Separate `blob` columns, service-per-DB | orders 0–1M on shard A, 1M–2M on shard B |

</details>
