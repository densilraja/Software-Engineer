# Unique ID Generation

> **Level:** Intermediate · Distributed systems need IDs that are unique across many machines, often sortable by time, compact, and generated without a central bottleneck.

## In one line

Distributed systems need IDs that are unique across many machines, often sortable by time, compact, and generated without a central bottleneck.

## Real-life analogy

Think of HLD like planning a metro network for a growing city: start with one line, then add stations, express tracks, and extra trains as crowds grow.

## Why it exists

- **Without it:** Without **Unique ID Generation**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Distributed systems need IDs that are unique across many machines, often sortable by time, compact, and generated without a central bottleneck.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Generate**

1. **Worker 1** → **Clock** (`now = 1734000000123`): 41 bits of milliseconds since a custom start date.
2. **Worker 1** → **order id A** (`time + machine 1 + seq 0`): Ravi's order id is made with no network call and no central server.
3. **Worker 2** → **order id B** (`same ms, machine 2`): Another order on server 2 in the same millisecond. A different machine id keeps it unique.
4. **Worker 1** → **order id C** (`same ms, seq 1`): Server 1's next order in that millisecond. Up to 4,096 per ms per server.
5. **order id A** → **orders table** (`insert`): Ids grow with time...
6. **order id C** → **orders table** (`insert`): ...so new rows go at the right edge of the index. Fast inserts, and ids sort by time.

**Clock goes back**

7. **Clock** → **Worker 1** (`NTP moves clock back 5 ms`): Reusing an old timestamp could create a duplicate id.
8. **Worker 1** (`wait until time passes the last one`): The generator pauses 5 ms (or fails fast) instead of risking a duplicate.

## Small example

```java
synchronized long nextId() {
  long now = System.currentTimeMillis() - EPOCH;
  if (now < lastTs) throw new IllegalStateException("clock moved backwards");
  if (now == lastTs) {
    seq = (seq + 1) & 0xFFF;
    if (seq == 0) while ((now = System.currentTimeMillis() - EPOCH) <= lastTs) {}   // wait next ms
  } else seq = 0;
  lastTs = now;
  return (now << 22) | (machineId << 12) | seq;
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Snowflake layout

```text
| 1 bit sign | 41 bits ms timestamp (custom epoch, ~69 years) | 10 bits machine id | 12 bits sequence |
→ 4,096 ids per ms per machine, 1,024 machines
```
Issues: clock skew/rollback (NTP), assigning unique machine ids (ZooKeeper, config, pod ordinal).

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Public-facing ids → avoid sequential (enumeration attacks); use random/opaque or encode (hashids).
- Skipping the basics of **Unique ID Generation** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Unique ID Generation** locally.

## Interview corner

<details><summary>Why not UUIDv4 as a primary key?</summary>
Random values insert all over the B-tree index, causing page splits and poor cache locality; time-ordered ids append at the end.
</details>

<details><summary>What happens if the clock goes backwards in Snowflake?</summary>
IDs could repeat; generators refuse or wait until time catches up, and use monotonic clocks/NTP slewing.
</details>

<details><summary>Explain Unique ID Generation in simple words.</summary>
Distributed systems need IDs that are unique across many machines, often sortable by time, compact, and generated without a central bottleneck.
</details>

## Quick revision

- **What it is:** Distributed systems need IDs that are unique across many machines, often sortable by time, compact, and generated without a central bottleneck.
- Requirements: unique, sortable?, size, coordination.
- UUIDv7/ULID or Snowflake for distributed systems.
- Watch clock skew and machine id assignment.
- Single relational DB, modest scale → `BIGSERIAL`/identity.

<details><summary>Quick comparison table (extra reference)</summary>

| Approach | Size | Sortable | Coordination | Notes |
|---|---|---|---|---|
| DB auto-increment | 64-bit | ✓ | Single DB | Simple; bottleneck and leaks counts; hard with shards |
| DB with step/offset | 64-bit | ~ | Per shard config | Shard 1: 1,3,5…; shard 2: 2,4,6… |
| Ticket server / range allocation | 64-bit | ~ | Central, batched | Fetch blocks of 1,000 ids (Flickr) |
| **UUIDv4** | 128-bit | ✗ | None | Random; bad B-tree locality |
| **UUIDv7 / ULID** | 128-bit | ✓ | None | Time-ordered + random; great default |
| **Snowflake** | 64-bit | ✓ | Worker id assignment | Twitter; compact, k-sorted |

</details>
