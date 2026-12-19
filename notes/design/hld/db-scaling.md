# Database Scaling

> **Level:** Intermediate · Most systems hit database limits first.

## In one line

Most systems hit database limits first.

## Real-life analogy

Think of HLD like planning a metro network for a growing city: start with one line, then add stations, express tracks, and extra trains as crowds grow.

## Why it exists

- **Without it:** Without **Database Scaling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Most systems hit database limits first.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Read**

1. **App tier** → **Redis** (`GET user:densil`): Profile reads try the cache first.
2. **Redis** → **App tier** (`miss`): Not cached.
3. **App tier** → **DB proxy / router** (`read user densil`): The router hashes the user id to pick a shard.
4. **DB proxy / router** → **Shard 1 replica** (`replica of shard 1`): Reads go to a replica so the primary stays free for writes.

**Write**

5. **App tier** → **DB proxy / router** (`update user ravi`): Ravi changes his address.
6. **DB proxy / router** → **Shard 2 primary** (`shard 2 primary`): Each primary handles only its own slice of users.
7. **Shard 2 primary** → **Shard 2 replica** (`replicate`): Replicas catch up a few milliseconds later.
8. **App tier** → **Redis** (`DEL user:ravi`): The old cached profile is removed.

## Small example

```bash
# Quick check command for Database Scaling
echo "Testing Database Scaling" # runs cleanly in your shell
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Skipping the basics of **Database Scaling** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Database Scaling** locally.
- Copying a snippet from the internet without checking how **Database Scaling** behaves under real production load.

## Interview corner

<details><summary>Your database CPU is at 90%. What do you do?</summary>
Find top queries, add indexes or fix N+1s, add caching for hot reads, move reads to replicas, then consider vertical scaling or partitioning.
</details>

<details><summary>When is sharding worth it?</summary>
When write throughput or data size exceeds what one primary can handle even after optimisation, caching and replicas.
</details>

<details><summary>Explain Database Scaling in simple words.</summary>
Most systems hit database limits first. Think of it like this: Think of HLD like planning a metro network for a growing city: start with one line, then add stations, express tracks, and extra trains as crowds grow.
</details>

## Quick revision

- **What it is:** Most systems hit database limits first.
- Optimise → cache → replicas → split → shard.
- Reads scale with caches/replicas; writes need partitioning.
- Pick SQL/NoSQL by access patterns and consistency needs.
- Read-heavy (catalog, profiles): cache + replicas go a long way.

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
