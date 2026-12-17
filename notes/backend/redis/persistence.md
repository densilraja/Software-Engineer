# Persistence (RDB & AOF)

> Redis keeps data in memory, but can persist it to disk so a restart doesn't lose everything. **RDB** takes point-in-time snapshots; **AOF** logs every write. Most production setups enable both.

## RDB snapshots
```
save 3600 1 300 100 60 10000   # snapshot if ≥1 change in 1h, ≥100 in 5m, ≥10000 in 1m
```
`BGSAVE` → Redis **forks**; the child writes `dump.rdb` using copy-on-write memory while the parent keeps serving.
- ✅ Compact, fast restarts, great for backups.
- ❌ Lose writes since the last snapshot; fork can pause big instances briefly and use extra memory.

## AOF (append-only file)
```
appendonly yes
appendfsync everysec    # always | everysec | no
```
Every write command is appended; on restart, Redis replays it.
| appendfsync | Durability | Speed |
|---|---|---|
| `always` | Lose ~nothing | Slowest |
| `everysec` | Lose ≤ 1 s | Good default |
| `no` | OS decides (~30 s) | Fastest |

The AOF is periodically **rewritten** (compacted) in the background. Redis 7 uses multi-part AOF with an RDB base + incremental files.

## Choosing
| Need | Config |
|---|---|
| Pure cache | Persistence off (or RDB only) |
| Lose ≤ 1 s | AOF everysec (+ RDB for backups) |
| Primary datastore | AOF + RDB + replicas — or consider a real DB |

## Recovery
On start, Redis loads AOF if enabled (more complete), else RDB. Copy RDB files off-box (S3) for backups. Managed services (ElastiCache, MemoryDB) handle snapshots; MemoryDB adds a durable multi-AZ transaction log.

## Interview questions
<details><summary>RDB vs AOF?</summary>RDB is periodic compact snapshots (fast restore, may lose minutes); AOF logs every write (lose at most ~1s with everysec, bigger files, slower restore). Use both for safety.</details>
<details><summary>Why does BGSAVE need extra memory?</summary>It forks; pages modified by the parent during the snapshot are copied (copy-on-write), so heavy writes during a save can nearly double memory.</details>

## Quick recap
RDB = snapshot via fork, AOF = write log with fsync policy. everysec + RDB backups is the common production choice.
