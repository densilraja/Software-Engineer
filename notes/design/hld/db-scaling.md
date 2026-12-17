# Database Scaling

> Most systems hit database limits first. Scale in stages: **optimise** (indexes, queries), **cache**, add **read replicas**, split **functionally** (per service), then **partition/shard**, or choose a distributed database built for scale.

## The ladder
| Step | Helps with | Cost |
|---|---|---|
| Indexes, query tuning, connection pooling | Everything | Low |
| Vertical scaling (bigger instance) | Everything, short term | Money |
| **Caching** (Redis, CDN) | Read-heavy load | Invalidation complexity |
| **Read replicas** | Read throughput | Replication lag |
| **Functional partitioning** (DB per service/domain) | Write + read, team autonomy | Cross-domain queries |
| **Table partitioning** | Big tables, retention | Partition key design |
| **Sharding** | Write throughput, storage | Cross-shard queries/transactions, ops |
| CQRS / read models | Complex reads | Eventual consistency |

## Read vs write heavy
- Read-heavy (catalog, profiles): cache + replicas go a long way.
- Write-heavy (events, IoT, chat messages): partitioning/sharding or write-optimised stores (Cassandra, DynamoDB, Kafka + batch writes).

## SQL vs NoSQL in design interviews
| Choose relational when | Choose NoSQL when |
|---|---|
| Complex queries, joins, transactions (payments, orders) | Simple key-based access at huge scale |
| Strong consistency needed | Flexible/evolving schema |
| Moderate scale or sharding via Vitess/Citus is acceptable | Massive write throughput, multi-region active-active |

## Connection management
Thousands of app instances × pool size can exhaust DB connections: use PgBouncer/RDS Proxy, right-size pools (cores × 2 is a common start), and timeouts.

## Archival and hot/cold data
Move old data to cheaper storage (S3 + Athena, warehouse), keep hot tables small; use TTLs for ephemeral data.

## Interview questions
<details><summary>Your database CPU is at 90%. What do you do?</summary>Find top queries, add indexes or fix N+1s, add caching for hot reads, move reads to replicas, then consider vertical scaling or partitioning.</details>
<details><summary>When is sharding worth it?</summary>When write throughput or data size exceeds what one primary can handle even after optimisation, caching and replicas.</details>

## Quick recap
- Optimise → cache → replicas → split → shard.
- Reads scale with caches/replicas; writes need partitioning.
- Pick SQL/NoSQL by access patterns and consistency needs.
