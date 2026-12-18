# NoSQL

> NoSQL databases relax rigid relational schemas and multi-table joins in exchange for horizontal scalability, flexible data models, and specialized access patterns (key-value, document, wide-column, graph).

## Four NoSQL families

| Family | Data model | Examples | Sweet spot |
|---|---|---|---|
| **Key-Value** | `key → blob/struct` | Redis, DynamoDB | Caching, sessions, rate limits, carts |
| **Document** | JSON / BSON docs | MongoDB, Couchbase | Catalogs, CMS, user profiles, flexible schemas |
| **Wide-Column** | Partition + clustering rows | Cassandra, ScyllaDB, HBase | Huge write throughput, time-series, IoT, chat history |
| **Graph** | Nodes + typed edges | Neo4j, Amazon Neptune | Social networks, fraud detection, recommendations |

## Runnable example

```text
Rule of thumb: Start with PostgreSQL (SQL) by default.
Add a NoSQL store when your access pattern, write scale, or schema clearly demands it.
```

## Common pitfalls (watch out)

- **Watch out:** NoSQL does NOT mean 'no schema' — it means 'schema on read'. Without disciplined app-level contracts, documents turn into an unmaintainable mess.

## Interview questions

<details><summary>Why do most NoSQL databases encourage denormalization?</summary>
Because cross-node distributed JOINs are slow and hard to scale. Storing related data together lets a single partition lookup return everything needed in one hop.
</details>

## Quick recap

- 4 families: Key-Value, Document, Wide-Column, Graph.
- Model around your queries (access patterns), not 3NF normalization.
- Default to SQL unless you have a clear reason to pick NoSQL.
