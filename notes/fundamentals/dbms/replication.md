# Replication

> **Replication** keeps copies of data on several machines for **high availability**, **read scaling** and **disaster recovery**. The key choices: who accepts writes, and whether replicas are updated **synchronously** or **asynchronously**.

## Topologies
| Topology | Writes go to | Notes |
|---|---|---|
| **Primary–replica** (leader–follower) | One primary | Most common (PostgreSQL, MySQL, RDS) |
| Multi-primary | Several nodes | Conflict resolution needed (Galera, global tables) |
| Leaderless | Any replica, quorum reads/writes | Dynamo, Cassandra (`W + R > N`) |

## Sync vs async
| | Synchronous | Asynchronous |
|---|---|---|
| Commit waits for replica? | Yes | No |
| Data loss on primary failure | None (RPO 0) | Recent writes may be lost |
| Write latency | Higher | Lower |
| Availability | Replica outage can block writes | Primary unaffected |
Common compromise: **semi-synchronous** (wait for at least one replica).

## How it's shipped
- **Physical / WAL streaming**: replicas replay the primary's log byte-for-byte (PostgreSQL streaming replication).
- **Logical**: row changes as events (MySQL binlog row format, PostgreSQL logical replication, Debezium CDC).

## Replication lag problems
| Problem | Example | Fix |
|---|---|---|
| Read-your-writes | User updates profile, refresh reads stale replica | Read own data from primary for a few seconds / session stickiness |
| Monotonic reads | Two reads hit different replicas, time goes backwards | Pin a user to one replica |
| Consistent prefix | See an answer before the question | Causal ordering |

## Failover
```text
primary dies → detect (health checks, consensus: Patroni/etcd, RDS) → promote most up-to-date replica
→ repoint clients (DNS/VIP/proxy) → old primary must not come back as primary (fencing)
```
Risk: **split brain** (two primaries) → fencing tokens, quorum-based leader election.

## Real-world view
RDS Multi-AZ (sync standby) for HA plus async read replicas for read traffic; read-only endpoints in the app (`@Transactional(readOnly=true)` routed to replicas); lag monitored with alerts; cross-region replica for DR.

## Commands to set up and check replication
```sql
-- PostgreSQL primary: check replicas and lag
SELECT client_addr, state, sync_state,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS lag_bytes
FROM pg_stat_replication;

-- on a replica
SELECT pg_is_in_recovery();                         -- true on replicas
SELECT now() - pg_last_xact_replay_timestamp() AS replica_delay;

-- logical replication (table-level, cross-version)
CREATE PUBLICATION orders_pub FOR TABLE orders, order_item;           -- on source
CREATE SUBSCRIPTION orders_sub CONNECTION 'host=src dbname=shop user=repl password=…'
  PUBLICATION orders_pub;                                              -- on target

-- MySQL replica
CHANGE REPLICATION SOURCE TO SOURCE_HOST='10.0.1.10', SOURCE_USER='repl', SOURCE_PASSWORD='…', SOURCE_AUTO_POSITION=1;
START REPLICA;
SHOW REPLICA STATUS\G        -- Seconds_Behind_Source, Replica_IO_Running, Replica_SQL_Running
```
Spring Boot read/write split: route `@Transactional(readOnly = true)` to the replica with an `AbstractRoutingDataSource`, or use the AWS JDBC wrapper's read/write splitting.

## Interview questions
<details><summary>Sync vs async replication trade-off?</summary>Sync gives zero data loss but higher latency and lower availability; async is fast but can lose the last writes on failover.</details>
<details><summary>How do you give read-your-writes consistency with replicas?</summary>Route a user's reads to the primary after they write (or until the replica has caught up to their write's log position).</details>
<details><summary>What is split brain?</summary>Two nodes both believe they are primary and accept writes, causing divergence; prevented by quorum election and fencing.</details>

## Quick recap
- Primary–replica most common; leaderless uses quorums.
- Sync = safe/slow, async = fast/may lose data.
- Handle lag (read-your-writes) and failover (fencing).
