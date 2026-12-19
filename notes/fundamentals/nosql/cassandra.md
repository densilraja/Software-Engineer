# Cassandra & Data Modeling

> **Level:** Advanced · Apache Cassandra is a masterless, peer-to-peer wide-column store built for massive write throughput and linear horizontal scaling.

## In one line

Apache Cassandra is a masterless, peer-to-peer wide-column store built for massive write throughput and linear horizontal scaling.

## Real-life analogy

Cassandra is like a giant row of diary notebooks arranged by date. You always write a new line at the end (super fast) and read by flipping straight to the day you want.

## Why it exists

- **Without it:** Without **Cassandra & Data Modeling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Apache Cassandra is a masterless, peer-to-peer wide-column store built for massive write throughput and linear horizontal scaling.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Client** → **Coordinator** (`INSERT (QUORUM)`): Any node can act as coordinator; it hashes the partition key.
2. **Coordinator** → **CommitLog**, **Memtable** (`append + RAM`): Sequential CommitLog write + Memtable update, acked immediately!
3. **Memtable** → **SSTable** (`async flush`): Later, Memtable flushes to sorted, immutable SSTables.

## Small example

```sql
-- Query: latest messages in a chat channel
CREATE TABLE messages_by_channel (
  channel_id UUID,
  created_at TIMESTAMP,
  msg_id     UUID,
  body       TEXT,
  PRIMARY KEY ((channel_id), created_at, msg_id)
) WITH CLUSTERING ORDER BY (created_at DESC);
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Real project use

In a **modern e-commerce or chat app**, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly.

## Common mistakes

- Never use ALLOW FILTERING in production: it scans every node in the cluster and falls over at scale.
- Avoid unbounded partitions (keep < 100 MB) and heavy DELETEs/UPDATEs (which create tombstones that slow down reads).
- Skipping the basics of **Cassandra & Data Modeling** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why does Cassandra forbid JOINs?</summary>
Data is partitioned across hundreds of nodes by partition key; JOINs would trigger unpredictable cross-node network scatter-gather. Instead, duplicate data into one table per query pattern.
</details>

<details><summary>Explain Cassandra & Data Modeling in simple words.</summary>
Apache Cassandra is a masterless, peer-to-peer wide-column store built for massive write throughput and linear horizontal scaling. Think of it like this: Cassandra is like a giant row of diary notebooks arranged by date.
</details>

<details><summary>When would you use Cassandra & Data Modeling in a real backend project?</summary>
In a modern e-commerce or chat app, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Apache Cassandra is a masterless, peer-to-peer wide-column store built for massive write throughput and linear horizontal scaling.
- Query-first modeling: 1 table per query.
- PRIMARY KEY ((partition_key), clustering_col): partition picks node, clustering sorts.
- Masterless ring, LSM tree (fast writes), tunable consistency (ONE / QUORUM / ALL).
- **Partition key** (hashed via consistent hashing): picks **which node** owns the row.
