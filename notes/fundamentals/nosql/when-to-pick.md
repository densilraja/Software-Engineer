# Choosing the Right Database

> A practical interview & architecture checklist to pick between PostgreSQL, Redis, MongoDB, Cassandra, Elasticsearch and Neo4j without over-engineering.

## Decision flowchart

1. **Need ACID transactions, money, or ad-hoc relational queries?** → **PostgreSQL / MySQL**.
2. **Sub-millisecond cache, session, lock or rate limiter?** → **Redis**.
3. **Full-text search, fuzzy matching, faceted analytics?** → **Elasticsearch / OpenSearch**.
4. **Flexible nested JSON documents with modest joins?** → **MongoDB**.
5. **Extreme write volume (>50k/s), multi-region active-active, known query patterns?** → **Cassandra / DynamoDB**.
6. **Deep multi-hop traversals (fraud, social, routing)?** → **Neo4j**.

## Runnable example

```text
Interview golden sentence:
"I'll start with PostgreSQL for strong ACID guarantees and simple operations,
add Redis for hot-key caching, and only introduce Cassandra if write throughput
outgrows a single primary."
```

## Common pitfalls (watch out)

- **Watch out:** Every extra database you add brings its own backups, upgrades, monitoring, failover and on-call burden — keep the stack as small as possible.

## Interview questions

<details><summary>Would you use MongoDB or PostgreSQL for a banking ledger?</summary>
PostgreSQL — strict schema, foreign keys, CHECK constraints, and battle-tested multi-row ACID isolation are essential for double-entry accounting.
</details>

## Quick recap

- Default to PostgreSQL; add Redis for speed; add specialized NoSQL only for proven bottlenecks.
