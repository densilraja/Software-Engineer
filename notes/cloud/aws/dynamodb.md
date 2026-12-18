# DynamoDB

> **Level:** Intermediate · DynamoDB is a fully managed, serverless key-value and document database with single-digit-millisecond latency at any scale.

## In one line

DynamoDB is a fully managed, serverless key-value and document database with single-digit-millisecond latency at any scale.

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **DynamoDB**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** DynamoDB is a fully managed, serverless key-value and document database with single-digit-millisecond latency at any scale.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Order service** → **Request router** (`PutItem USER#42 / ORDER#9002`): The SDK sends the item with its full key.
2. **Request router** (`hash("USER#42") → B`): The partition key is hashed to choose a partition; each is replicated across 3 AZs.
3. **Request router** → **Partition B** (`write (condition ok)`): Attribute_not_exists(PK) prevents overwriting an existing order.
4. **Order service** → **Request router** (`Query PK=USER#42, SK begins_with ORDER#2026-12`): One request fetches all December orders for the user.
5. **Request router** → **Partition B** (`range read on sorted SK`): Items in a partition are stored sorted by SK, so ranges are cheap.
6. **Request router** → **Partition A** (`10k writes/s to COUNTER`): A single popular key overloads one partition and gets throttled.

## Small example

```java
// Minimal example: DynamoDB
dynamo.putItem(r -> r.tableName("app")
  .item(Map.of("PK", s("USER#42"), "SK", s("ORDER#2026-12-15#9002"), "total", n("499")))
  .conditionExpression("attribute_not_exists(PK)"));
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- `GetItem` (by full key), `Query` (one partition, SK conditions), `Scan` (whole table: avoid).
- Skipping the basics of **DynamoDB** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **DynamoDB** locally.

## Interview corner

<details><summary>Why avoid Scan?</summary>
It reads every item in the table, consuming capacity proportional to table size. Query reads only one partition.
</details>

<details><summary>What is a hot partition and how do you fix it?</summary>
Too many requests to one partition key. Use better key design, write sharding, or caching (DAX).
</details>

<details><summary>GSI vs LSI?</summary>
GSI: any PK/SK, added anytime, own capacity, eventually consistent. LSI: same PK, created with the table, supports strong reads, 10 GB per PK limit.
</details>

## Quick revision

- **What it is:** DynamoDB is a fully managed, serverless key-value and document database with single-digit-millisecond latency at any scale.
- Design from access patterns; PK spreads data, SK orders it.
- Query, not Scan; GSIs for extra patterns.
- Watch for hot keys; use Streams for change events.
- `GetItem` (by full key), `Query` (one partition, SK conditions), `Scan` (whole table: avoid).

<details><summary>Quick comparison table (extra reference)</summary>

| Term | Meaning |
|---|---|
| Table | Collection of items (no fixed schema except the key) |
| Item | A row, up to 400 KB |
| **Partition key (PK)** | Hashed to pick the partition that stores the item |
| **Sort key (SK)** | Orders items inside a partition; enables range queries |
| GSI | Global secondary index: different PK/SK, eventually consistent |
| LSI | Local secondary index: same PK, different SK, created with the table |

</details>
