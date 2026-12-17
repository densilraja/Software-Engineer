# Unique ID Generation

> Distributed systems need IDs that are **unique** across many machines, often **sortable by time**, compact, and generated without a central bottleneck.

## Options
| Approach | Size | Sortable | Coordination | Notes |
|---|---|---|---|---|
| DB auto-increment | 64-bit | ✓ | Single DB | Simple; bottleneck and leaks counts; hard with shards |
| DB with step/offset | 64-bit | ~ | Per shard config | Shard 1: 1,3,5…; shard 2: 2,4,6… |
| Ticket server / range allocation | 64-bit | ~ | Central, batched | Fetch blocks of 1,000 ids (Flickr) |
| **UUIDv4** | 128-bit | ✗ | None | Random; bad B-tree locality |
| **UUIDv7 / ULID** | 128-bit | ✓ | None | Time-ordered + random; great default |
| **Snowflake** | 64-bit | ✓ | Worker id assignment | Twitter; compact, k-sorted |

## Snowflake layout
```text
| 1 bit sign | 41 bits ms timestamp (custom epoch, ~69 years) | 10 bits machine id | 12 bits sequence |
→ 4,096 ids per ms per machine, 1,024 machines
```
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
Issues: clock skew/rollback (NTP), assigning unique machine ids (ZooKeeper, config, pod ordinal).

## Choosing
- Single relational DB, modest scale → `BIGSERIAL`/identity.
- Distributed, need DB-friendly ordering → **UUIDv7/ULID** (no coordination) or Snowflake (64-bit).
- Public-facing ids → avoid sequential (enumeration attacks); use random/opaque or encode (hashids).
- Short codes (URL shortener) → base62 of a counter/Snowflake.

## Interview questions
<details><summary>Why not UUIDv4 as a primary key?</summary>Random values insert all over the B-tree index, causing page splits and poor cache locality; time-ordered ids append at the end.</details>
<details><summary>What happens if the clock goes backwards in Snowflake?</summary>IDs could repeat; generators refuse or wait until time catches up, and use monotonic clocks/NTP slewing.</details>

## Quick recap
- Requirements: unique, sortable?, size, coordination.
- UUIDv7/ULID or Snowflake for distributed systems.
- Watch clock skew and machine id assignment.
