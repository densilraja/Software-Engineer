# Persistence (RDB & AOF)

> **Level:** Intermediate · Redis keeps data in memory, but can persist it to disk so a restart doesn't lose everything.

## In one line

Redis keeps data in memory, but can persist it to disk so a restart doesn't lose everything.

## Real-life analogy

Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power cut never wipes it out.

## Why it exists

- **Without it:** Without **Persistence (RDB & AOF)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Redis keeps data in memory, but can persist it to disk so a restart doesn't lose everything.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Clients** → **Redis (parent)** (`10,000 writes in 60s`): A save rule triggers BGSAVE.
2. **Redis (parent)** → **Forked child** (`fork()`): The child sees a frozen view of memory via copy-on-write.
3. **Forked child** → **dump.rdb** (`write snapshot`): Compact file, ideal for backups and fast restarts.
4. **dump.rdb** (`crash later → lose writes since snapshot`): RDB alone can lose minutes of data.
5. **Clients** → **Redis (parent)** (`SET / INCR …`): SET / INCR …
6. **Redis (parent)** → **appendonly.aof** (`append command`): Every write command is appended; fsync once per second.

## Small example

```text
appendonly yes
appendfsync everysec    # always | everysec | no
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Persistence (RDB & AOF).

## Hands-on: more code and commands

### RDB snapshots

```
save 3600 1 300 100 60 10000   # snapshot if ≥1 change in 1h, ≥100 in 5m, ≥10000 in 1m
```
`BGSAVE` → Redis **forks**; the child writes `dump.rdb` using copy-on-write memory while the parent keeps serving.
- ✅ Compact, fast restarts, great for backups.
- ❌ Lose writes since the last snapshot; fork can pause big instances briefly and use extra memory.

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- Skipping the basics of **Persistence (RDB & AOF)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Persistence (RDB & AOF)** locally.
- Copying a snippet from the internet without checking how **Persistence (RDB & AOF)** behaves under real production load.

## Interview corner

<details><summary>RDB vs AOF?</summary>
RDB is periodic compact snapshots (fast restore, may lose minutes); AOF logs every write (lose at most ~1s with everysec, bigger files, slower restore). Use both for safety.
</details>

<details><summary>Why does BGSAVE need extra memory?</summary>
It forks; pages modified by the parent during the snapshot are copied (copy-on-write), so heavy writes during a save can nearly double memory.
</details>

<details><summary>Explain Persistence (RDB & AOF) in simple words.</summary>
Redis keeps data in memory, but can persist it to disk so a restart doesn't lose everything. Think of it like this: Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power…
</details>

## Quick revision

- **What it is:** Redis keeps data in memory, but can persist it to disk so a restart doesn't lose everything.
- ✅ Compact, fast restarts, great for backups.
- ❌ Lose writes since the last snapshot; fork can pause big instances briefly and use extra memory.
- **Watch out:** Skipping the basics of Persistence (RDB & AOF) and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `10,000 writes in 60s` and finishes at `replay log`.

<details><summary>Quick comparison table (extra reference)</summary>

| appendfsync | Durability | Speed |
|---|---|---|
| `always` | Lose ~nothing | Slowest |
| `everysec` | Lose ≤ 1 s | Good default |
| `no` | OS decides (~30 s) | Fastest |

</details>
