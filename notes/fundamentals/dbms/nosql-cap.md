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

## Interview questions
<details><summary>Explain CAP with an example.</summary>Two data centers lose connectivity. A CP system makes one side reject writes to avoid divergence; an AP system lets both accept writes and reconciles conflicts later.</details>
<details><summary>When choose NoSQL over SQL?</summary>When access patterns are simple and known, scale or write throughput exceeds a single node, or the data model (documents, graphs) fits better.</details>
<details><summary>What does W + R > N guarantee?</summary>Every read quorum overlaps at least one replica that has the latest acknowledged write.</details>

## Quick recap
- Key-value, document, wide-column, graph, search, time series.
- CAP: under partition choose C or A; PACELC adds latency vs consistency.
- Quorums tune consistency; eventual consistency needs conflict handling.
