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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Write & query**

1. **Order service** → **Request router** (`PutItem USER#42 / ORDER#9002`): The SDK sends the item with its full key.
2. **Request router** (`hash("USER#42") → B`): The partition key is hashed to choose a partition; each is replicated across 3 AZs.
3. **Request router** → **Partition B** (`write (condition ok)`): Attribute_not_exists(PK) prevents overwriting an existing order.
4. **Order service** → **Request router** (`Query PK=USER#42, SK begins_with ORDER#2026-12`): One request fetches all December orders for the user.
5. **Request router** → **Partition B** (`range read on sorted SK`): Items in a partition are stored sorted by SK, so ranges are cheap.

**Hot key & Streams**

6. **Request router** → **Partition A** (`10k writes/s to COUNTER`): A single popular key overloads one partition and gets throttled.
7. **Order service** (`shard: COUNTER#0..9`): Write sharding spreads the key over 10 partitions; reads sum them.
8. **Partition B** → **DynamoDB Stream** (`INSERT event`): Every change appears in the stream in order per key.
9. **DynamoDB Stream** → **Lambda** (`batch of records`): Lambda consumes the stream to update OpenSearch, send emails or build aggregates.

## Small example

```java
// Minimal example: DynamoDB
dynamo.putItem(r -> r.tableName("app")
  .item(Map.of("PK", s("USER#42"), "SK", s("ORDER#2026-12-15#9002"), "total", n("499")))
  .conditionExpression("attribute_not_exists(PK)"));
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Single-table design example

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

### create a table and read/write items

**Console steps**
1. DynamoDB → **Create table** → name `Orders` → Partition key `PK` (String), Sort key `SK` (String).
2. Table settings: *Customize* → capacity mode **On-demand**.
3. Create → Explore items → **Create item** → `PK = CUSTOMER#42`, `SK = ORDER#2026-12-18#1001`, add `amount`, `status`.
4. Indexes → **Create GSI** `GSI1` on `status` + `SK` to query orders by status.
5. Additional settings: enable **Point-in-time recovery** and **TTL** on attribute `expiresAt`.

**AWS CLI**
```bash
aws dynamodb create-table --table-name Orders \
  --attribute-definitions AttributeName=PK,AttributeType=S AttributeName=SK,AttributeType=S \
  --key-schema AttributeName=PK,KeyType=HASH AttributeName=SK,KeyType=RANGE \
  --billing-mode PAY_PER_REQUEST

aws dynamodb put-item --table-name Orders --item '{
  "PK":{"S":"CUSTOMER#42"},"SK":{"S":"ORDER#2026-12-18#1001"},
  "amount":{"N":"499"},"status":{"S":"PAID"}}'

aws dynamodb query --table-name Orders \
  --key-condition-expression "PK = :pk AND begins_with(SK, :o)" \
  --expression-attribute-values '{":pk":{"S":"CUSTOMER#42"},":o":{"S":"ORDER#2026-12"}}'

aws dynamodb update-item --table-name Orders \
  --key '{"PK":{"S":"CUSTOMER#42"},"SK":{"S":"ORDER#2026-12-18#1001"}}' \
  --update-expression "SET #s = :new" --condition-expression "#s = :old" \
  --expression-attribute-names '{"#s":"status"}' \
  --expression-attribute-values '{":new":{"S":"SHIPPED"},":old":{"S":"PAID"}}'

aws dynamodb update-continuous-backups --table-name Orders \
  --point-in-time-recovery-specification PointInTimeRecoveryEnabled=true
```

**Java (Enhanced Client, SDK v2)**
```java
@DynamoDbBean
public class OrderItem {
    private String pk, sk, status; private long amount;
    @DynamoDbPartitionKey @DynamoDbAttribute("PK") public String getPk() { return pk; }
    @DynamoDbSortKey      @DynamoDbAttribute("SK") public String getSk() { return sk; }
    // other getters/setters…
}

DynamoDbEnhancedClient enhanced = DynamoDbEnhancedClient.create();
DynamoDbTable<OrderItem> table = enhanced.table("Orders", TableSchema.fromBean(OrderItem.class));
table.putItem(order);
List<OrderItem> dec = table.query(QueryConditional.sortBeginsWith(
        k -> k.partitionValue("CUSTOMER#42").sortValue("ORDER#2026-12"))).items().stream().toList();
```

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
