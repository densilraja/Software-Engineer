# Cassandra & Data Modeling

> Apache Cassandra is a masterless, peer-to-peer wide-column store built for massive write throughput and linear horizontal scaling. Always design tables around your queries first.

## Primary key = Partition Key + Clustering Columns

- **Partition key** (hashed via consistent hashing): picks **which node** owns the row.
- **Clustering columns:** determine the **on-disk sort order** inside that partition.
- **Write path:** append to CommitLog (sequential disk) + write to Memtable (RAM) → async flush to immutable SSTables (LSM tree). That's why writes are blazing fast!

## Runnable example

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

## Common pitfalls (watch out)

- **Watch out:** Never use ALLOW FILTERING in production — it scans every node in the cluster and falls over at scale.
- **Watch out:** Avoid unbounded partitions (keep < 100 MB) and heavy DELETEs/UPDATEs (which create tombstones that slow down reads).

## Interview questions

<details><summary>Why does Cassandra forbid JOINs?</summary>
Data is partitioned across hundreds of nodes by partition key; JOINs would trigger unpredictable cross-node network scatter-gather. Instead, duplicate data into one table per query pattern.
</details>

## Quick recap

- Query-first modeling: 1 table per query.
- PRIMARY KEY ((partition_key), clustering_col) — partition picks node, clustering sorts.
- Masterless ring, LSM tree (fast writes), tunable consistency (ONE / QUORUM / ALL).
