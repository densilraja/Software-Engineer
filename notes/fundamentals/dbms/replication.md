# Replication

> **Level:** Intermediate · Replication keeps copies of data on several machines for high availability, read scaling and disaster recovery.

## In one line

Replication keeps copies of data on several machines for high availability, read scaling and disaster recovery.

## Real-life analogy

Replication is like a restaurant franchise keeping a master recipe book (primary) and sending photo-copies to five branch kitchens (read replicas) so everyone can read faster.

## Why it exists

- **Without it:** Without **Replication**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Replication keeps copies of data on several machines for high availability, read scaling and disaster recovery.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Lag**

1. **App** → **Primary** (`UPDATE address = 'Flat 12B'`): Writes always go to the primary.
2. **Primary** → **App** (`COMMIT ok`): Async: the commit doesn't wait for replicas.
3. **Primary** → **Replica 1** (`WAL stream`): Changes are shipped continuously.
4. **App** → **Replica 2** (`SELECT name (read replica)`): The profile page reads from a replica.
5. **Replica 2** → **App** (`old name`): Replica 2 is 3 s behind: the user doesn't see their own write.
6. **App** (`route own reads to primary for 5 s`): Read-your-writes fix.

**Failover**

7. **Primary** (`crash`): The primary disappears.
8. **Failover manager** → **Primary** (`health checks fail`): A quorum agrees it's down.
9. **Failover manager** → **Replica 1** (`promote (least lag)`): Writes not yet replicated (async) may be lost.
10. **Failover manager** → **Writer endpoint** (`point writer → replica 1`): Clients reconnect to the new primary.
11. **Replica 1** → **Replica 2** (`replicate from new primary`): The old primary is fenced so it can't return as a second primary (split brain).

## Small example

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

```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Failover

```text
primary dies → detect (health checks, consensus: Patroni/etcd, RDS) → promote most up-to-date replica
→ repoint clients (DNS/VIP/proxy) → old primary must not come back as primary (fencing)
```
Risk: **split brain** (two primaries) → fencing tokens, quorum-based leader election.

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Sync = safe/slow, async = fast/may lose data.
- Skipping the basics of **Replication** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Replication** locally.

## Interview corner

<details><summary>Sync vs async replication trade-off?</summary>
Sync gives zero data loss but higher latency and lower availability; async is fast but can lose the last writes on failover.
</details>

<details><summary>How do you give read-your-writes consistency with replicas?</summary>
Route a user's reads to the primary after they write (or until the replica has caught up to their write's log position).
</details>

<details><summary>What is split brain?</summary>
Two nodes both believe they are primary and accept writes, causing divergence; prevented by quorum election and fencing.
</details>

## Quick revision

- **What it is:** Replication keeps copies of data on several machines for high availability, read scaling and disaster recovery.
- Primary–replica most common; leaderless uses quorums.
- Sync = safe/slow, async = fast/may lose data.
- Handle lag (read-your-writes) and failover (fencing).
- **Physical / WAL streaming**: replicas replay the primary's log byte-for-byte (PostgreSQL streaming replication).

<details><summary>Quick comparison table (extra reference)</summary>

| Topology | Writes go to | Notes |
|---|---|---|
| **Primary–replica** (leader–follower) | One primary | Most common (PostgreSQL, MySQL, RDS) |
| Multi-primary | Several nodes | Conflict resolution needed (Galera, global tables) |
| Leaderless | Any replica, quorum reads/writes | Dynamo, Cassandra (`W + R > N`) |

</details>
