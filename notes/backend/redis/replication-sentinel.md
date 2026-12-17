# Replication & Sentinel

> A **primary** handles writes and streams them **asynchronously** to **replicas**, which serve reads and act as hot standbys. **Sentinel** monitors the primary and **promotes a replica** automatically when it fails.

## Replication
```
# on replica
replicaof 10.0.1.10 6379
```
1. Replica connects; primary runs a full sync (RDB snapshot + buffered writes).
2. Afterwards the primary streams every write command.
3. Reconnects after short outages use **partial resync** from the replication backlog.

Async ⇒ a write acknowledged by the primary can be lost if the primary dies before replicating. `WAIT 1 100` blocks until ≥1 replica acked (reduces, doesn't eliminate, loss). `min-replicas-to-write` refuses writes when replicas are missing.

Reads from replicas may be slightly stale (replication lag).

## Sentinel
Run ≥3 Sentinel processes (different hosts/AZs).
1. Each pings the primary; one marks it **subjectively down** after `down-after-milliseconds`.
2. When a **quorum** agrees → **objectively down**.
3. Sentinels elect a leader, which picks the best replica (priority, most data) and promotes it (`REPLICAOF NO ONE`).
4. Other replicas are re-pointed; the old primary becomes a replica when it returns.
5. Clients ask Sentinel "who is master for `mymaster`?" and reconnect.

```
sentinel monitor mymaster 10.0.1.10 6379 2
sentinel down-after-milliseconds mymaster 5000
sentinel failover-timeout mymaster 60000
```

## Managed
ElastiCache / MemoryDB: Multi-AZ with automatic failover, DNS endpoint updated for you.

## Interview questions
<details><summary>Can Redis lose acknowledged writes on failover?</summary>Yes. Replication is asynchronous, so writes not yet replicated are lost when a replica is promoted. WAIT and min-replicas-to-write narrow the window.</details>
<details><summary>Why at least 3 Sentinels?</summary>To reach a majority quorum and avoid split-brain decisions when one Sentinel or its network is down.</details>

## Quick recap
Primary → async replicas; Sentinel quorum detects failure and promotes a replica; clients discover the new primary via Sentinel.
