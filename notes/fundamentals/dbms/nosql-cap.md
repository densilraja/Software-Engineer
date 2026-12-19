# NoSQL & CAP

> **Level:** Intermediate · NoSQL databases trade some relational features (joins, rigid schema, multi-row transactions) for horizontal scale, flexible data models or specific access patterns.

## In one line

NoSQL databases trade some relational features (joins, rigid schema, multi-row transactions) for horizontal scale, flexible data models or specific access patterns.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **NoSQL & CAP**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** NoSQL databases trade some relational features (joins, rigid schema, multi-row transactions) for horizontal scale, flexible data models or specific access patterns.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Normal**

1. **Client (Mumbai)** → **Node A** (`write x = 2`): Both nodes hold x = 1 initially.
2. **Node A** → **Network link** (`replicate`): The change travels to the other node.
3. **Network link** → **Node B** (`x = 2`): Replicas agree.
4. **Client (Singapore)** → **Node B** (`read → 2`): Without partitions you get both C and A (PACELC: then trade latency vs consistency).

**CP during partition**

5. **Network link** (`partition`): A and B can't talk.
6. **Client (Mumbai)** → **Node A** (`write x = 3`): A has the majority/leader side.
7. **Client (Singapore)** → **Node B** (`read x`): B can't confirm it has the latest value.
8. **Node B** → **Client (Singapore)** (`error / timeout`): CP: sacrifice availability on the minority side to never return stale data (etcd, ZooKeeper).

**AP during partition**

9. **Network link** (`partition`): Same split.
10. **Client (Mumbai)** → **Node A** (`write x = 3`): Accepted locally.
11. **Client (Singapore)** → **Node B** (`read x`): B answers with what it has.
12. **Node B** → **Client (Singapore)** (`x = 2 (stale)`): AP: always respond, maybe stale (Cassandra, DynamoDB eventual reads).
13. **Network link** → **Node B** (`heal → x = 3`): After the partition heals, replicas converge (eventual consistency).

## Small example

```bash
# MongoDB (document)
mongosh "mongodb://localhost:27017/shop"
db.orders.insertOne({ _id: 1001, customerId: 42, status: "PAID", items: [{ sku: "sku-9", qty: 2 }] })
db.orders.find({ customerId: 42, status: "PAID" }).sort({ _id: -1 }).limit(10)
db.orders.createIndex({ customerId: 1, status: 1 })
db.orders.updateOne({ _id: 1001 }, { $set: { status: "SHIPPED" } })
db.orders.aggregate([{ $match: { status: "PAID" } }, { $group: { _id: "$customerId", n: { $sum: 1 } } }])

# Redis (key-value)
redis-cli SET order:1001 '{"status":"PAID"}' EX 3600
redis-cli HSET order:1001:h status PAID customerId 42

# Cassandra (wide-column, CQL)
cqlsh -e "CREATE TABLE shop.orders_by_customer (customer_id bigint, created_at timestamp, order_id bigint, status text,
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- Skipping the basics of **NoSQL & CAP** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **NoSQL & CAP** locally.
- Copying a snippet from the internet without checking how **NoSQL & CAP** behaves under real production load.

## Interview corner

<details><summary>Explain CAP with an example.</summary>
Two data centers lose connectivity. A CP system makes one side reject writes to avoid divergence; an AP system lets both accept writes and reconciles conflicts later.
</details>

<details><summary>When choose NoSQL over SQL?</summary>
When access patterns are simple and known, scale or write throughput exceeds a single node, or the data model (documents, graphs) fits better.
</details>

<details><summary>What does W + R > N guarantee?</summary>
Every read quorum overlaps at least one replica that has the latest acknowledged write.
</details>

## Quick revision

- **What it is:** NoSQL databases trade some relational features (joins, rigid schema, multi-row transactions) for horizontal scale, flexible data models or specific access patterns.
- Key-value, document, wide-column, graph, search, time series.
- CAP: under partition choose C or A; PACELC adds latency vs consistency.
- Quorums tune consistency; eventual consistency needs conflict handling.
- **Consistency** (linearizable: every read sees the latest write), or

<details><summary>Quick comparison table (extra reference)</summary>

| Family | Model | Examples | Good for |
|---|---|---|---|
| **Key-value** | key → blob | Redis, DynamoDB, Riak | Sessions, caches, carts |
| **Document** | JSON documents | MongoDB, Couchbase, Firestore | Flexible entities, catalogs |
| **Wide-column** | Rows with dynamic columns, partitioned | Cassandra, HBase, Bigtable | Time series, huge write volume |
| **Graph** | Nodes + edges | Neo4j, Neptune | Social graphs, recommendations, fraud |
| Search | Inverted index | Elasticsearch, OpenSearch | Full-text search, log analytics |
| Time series | Time-indexed metrics | InfluxDB, TimescaleDB, Prometheus | Metrics, IoT |

</details>
