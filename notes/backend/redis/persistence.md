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

**RDB snapshot**

1. **food app** → **Redis (parent)** (`10,000 cart writes in 60 s`): The save rule triggers a background snapshot.
2. **Redis (parent)** → **Forked child** (`fork()`): A child process sees a frozen copy of memory.
3. **Forked child** → **dump.rdb** (`write dump.rdb`): A compact file, good for backups.
4. **dump.rdb** (`crash at 21:04`): Restoring from the 21:00 snapshot loses 4 minutes of cart changes.

**AOF log**

5. **food app** → **Redis (parent)** (`HSET cart:ravi biryani 2`): Ravi adds 2 biryanis.
6. **Redis (parent)** → **appendonly.aof** (`append the command`): Every write is appended and flushed once a second.
7. **Redis (parent)** (`crash`): The process dies.
8. **appendonly.aof** → **Restart** (`replay the log`): On restart Redis replays the log. Ravi's cart is still there.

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
