# DynamoDB

> **DynamoDB** is a fully managed, serverless key-value and document database with single-digit-millisecond latency at any scale. You design tables around your **access patterns**, not around normalised entities.

## Core concepts
| Term | Meaning |
|---|---|
| Table | Collection of items (no fixed schema except the key) |
| Item | A row, up to 400 KB |
| **Partition key (PK)** | Hashed to pick the partition that stores the item |
| **Sort key (SK)** | Orders items inside a partition; enables range queries |
| GSI | Global secondary index: different PK/SK, eventually consistent |
| LSI | Local secondary index: same PK, different SK, created with the table |

## Single-table design example
| PK | SK | Attributes |
|---|---|---|
| `USER#42` | `PROFILE` | name, email |
| `USER#42` | `ORDER#2026-12-01#9001` | total, status |
| `USER#42` | `ORDER#2026-12-15#9002` | total, status |
| `ORDER#9002` | `ITEM#1` | sku, qty |

```text
"Get user 42 and their December orders" →
Query PK = "USER#42" AND begins_with(SK, "ORDER#2026-12")
```

## Reading & writing
- `GetItem` (by full key), `Query` (one partition, SK conditions), `Scan` (whole table: avoid).
- Reads are **eventually consistent** by default; ask for strongly consistent reads when needed.
- **Conditional writes** for optimistic locking: `ConditionExpression: version = :v`.
- **Transactions** (`TransactWriteItems`) across up to 100 items.
- **TTL** deletes expired items for free (sessions, OTPs).

```java
dynamo.putItem(r -> r.tableName("app")
  .item(Map.of("PK", s("USER#42"), "SK", s("ORDER#2026-12-15#9002"), "total", n("499")))
  .conditionExpression("attribute_not_exists(PK)"));
```

## Capacity
| Mode | Use |
|---|---|
| **On-demand** | Unknown or spiky traffic, pay per request |
| **Provisioned** + auto scaling | Steady, predictable traffic; cheaper |

A **hot partition** (one PK receiving most traffic) throttles even if the table has spare capacity: choose high-cardinality keys, add write sharding (`PK = "COUNTER#" + rand(10)`).

## Extras
- **DynamoDB Streams**: ordered change log → Lambda for search indexing, events, aggregates.
- **DAX**: in-memory cache, microsecond reads.
- **Global tables**: multi-region, multi-active replication.
- PITR backups, encryption at rest by default.

## Real-world view
Shopping carts, sessions, user profiles, IoT readings, leaderboards and idempotency keys. Teams list access patterns first, then design keys and GSIs to serve each with a single `Query`.

## Interview questions
<details><summary>Why avoid Scan?</summary>It reads every item in the table, consuming capacity proportional to table size. Query reads only one partition.</details>
<details><summary>What is a hot partition and how do you fix it?</summary>Too many requests to one partition key. Use better key design, write sharding, or caching (DAX).</details>
<details><summary>GSI vs LSI?</summary>GSI: any PK/SK, added anytime, own capacity, eventually consistent. LSI: same PK, created with the table, supports strong reads, 10 GB per PK limit.</details>

## Quick recap
- Design from access patterns; PK spreads data, SK orders it.
- Query, not Scan; GSIs for extra patterns.
- Watch for hot keys; use Streams for change events.
