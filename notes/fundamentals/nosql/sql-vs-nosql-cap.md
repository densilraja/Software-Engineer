# SQL vs NoSQL & CAP Theorem

> CAP states that during a network Partition (P), a distributed store must choose Consistency (C) or Availability (A). PACELC extends it: even without a partition (E), you trade Latency (L) vs Consistency (C).

## SQL vs NoSQL

| Dimension | SQL (Postgres, MySQL) | NoSQL (Mongo, Cassandra, Redis) |
|---|---|---|
| Schema | Fixed (schema-on-write) | Flexible (schema-on-read) |
| Scaling | Primarily vertical + read replicas | Primarily horizontal (sharding) |
| Joins | Rich, ad-hoc | Rare / avoided |
| Guarantees | ACID | BASE (or tunable / single-doc ACID) |

## CAP in practice

- **CP** (refuse writes/reads on minority side): etcd, ZooKeeper, HBase, MongoDB (default).
- **AP** (serve possibly stale data): Cassandra, DynamoDB (default), DNS.

## Runnable example

```text
Quorum formula (leaderless, e.g. Cassandra/DynamoDB):
W + R > N  ==> strong consistency (read sees latest write)
Example: N=3 replicas, W=2, R=2  (2 + 2 > 3)
```

## Common pitfalls (watch out)

- **Watch out:** In distributed systems you CANNOT 'drop P' and be CA — network partitions are inevitable. You only ever choose CP vs AP.

## Interview questions

<details><summary>What does BASE stand for?</summary>
Basically Available (system responds), Soft state (state may change over time without input), Eventual consistency (replicas converge once writes stop).
</details>

## Quick recap

- CAP: during Partition, pick C or A.
- PACELC: Else (normal ops), pick Latency or Consistency.
- Quorum: W + R > N gives strong consistency.
