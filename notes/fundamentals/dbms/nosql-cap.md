# NoSQL & CAP

> **NoSQL** databases trade some relational features (joins, rigid schema, multi-row transactions) for horizontal scale, flexible data models or specific access patterns. The **CAP theorem** explains a core trade-off of distributed data: during a network **partition**, choose **consistency** or **availability**.

## NoSQL families
| Family | Model | Examples | Good for |
|---|---|---|---|
| **Key-value** | key → blob | Redis, DynamoDB, Riak | Sessions, caches, carts |
| **Document** | JSON documents | MongoDB, Couchbase, Firestore | Flexible entities, catalogs |
| **Wide-column** | Rows with dynamic columns, partitioned | Cassandra, HBase, Bigtable | Time series, huge write volume |
| **Graph** | Nodes + edges | Neo4j, Neptune | Social graphs, recommendations, fraud |
| Search | Inverted index | Elasticsearch, OpenSearch | Full-text search, log analytics |
| Time series | Time-indexed metrics | InfluxDB, TimescaleDB, Prometheus | Metrics, IoT |

## SQL vs NoSQL
| | Relational | NoSQL (typical) |
|---|---|---|
| Schema | Fixed, migrations | Flexible / schema-on-read |
| Queries | Ad-hoc SQL, joins | Designed around access patterns |
| Transactions | Multi-row ACID | Often single-item (many now offer more) |
| Scaling | Vertical + replicas, sharding is hard | Horizontal by design |

## CAP theorem
In a distributed system, when a **Partition** happens you can keep only one of:
- **Consistency** (linearizable: every read sees the latest write), or
- **Availability** (every request to a non-failed node gets a response).

| Choice | Behaviour during partition | Examples |
|---|---|---|
| **CP** | Refuse/timeout some requests to stay consistent | ZooKeeper, etcd, HBase, MongoDB (majority), Spanner |
| **AP** | Answer with possibly stale data, reconcile later | Cassandra, DynamoDB (eventual), Couchbase, DNS |

Partitions are unavoidable, so "CA" isn't an option for distributed systems.

## PACELC
If **P**artition: choose **A** or **C**; **E**lse (normal operation): choose **L**atency or **C**onsistency. E.g. DynamoDB/Cassandra: PA/EL; Spanner: PC/EC.

## Tunable consistency (quorums)
N replicas, write to W, read from R. `W + R > N` → reads overlap the latest write (strong-ish). Cassandra: `QUORUM` vs `ONE` per query.

## Eventual consistency tools
Vector clocks / last-write-wins, read repair, hinted handoff, anti-entropy (Merkle trees), CRDTs.

## Hands-on: same data in different NoSQL stores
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
          PRIMARY KEY ((customer_id), created_at)) WITH CLUSTERING ORDER BY (created_at DESC);"
cqlsh -e "SELECT * FROM shop.orders_by_customer WHERE customer_id = 42 LIMIT 10;"
cqlsh -e "CONSISTENCY QUORUM;"          # tune C vs A per query

# DynamoDB (key-value/document)
aws dynamodb get-item --table-name Orders --key '{"PK":{"S":"CUSTOMER#42"},"SK":{"S":"ORDER#1001"}}' --consistent-read
```

## Interview questions
<details><summary>Explain CAP with an example.</summary>Two data centers lose connectivity. A CP system makes one side reject writes to avoid divergence; an AP system lets both accept writes and reconciles conflicts later.</details>
<details><summary>When choose NoSQL over SQL?</summary>When access patterns are simple and known, scale or write throughput exceeds a single node, or the data model (documents, graphs) fits better.</details>
<details><summary>What does W + R > N guarantee?</summary>Every read quorum overlaps at least one replica that has the latest acknowledged write.</details>

## Quick recap
- Key-value, document, wide-column, graph, search, time series.
- CAP: under partition choose C or A; PACELC adds latency vs consistency.
- Quorums tune consistency; eventual consistency needs conflict handling.
