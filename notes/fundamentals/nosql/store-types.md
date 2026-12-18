# NoSQL Store Types

> Match the data structure of your problem directly to the right NoSQL storage model.

## Deep comparison

- **Key-Value (Redis, DynamoDB):** simplest `O(1)` lookup by key. Great for caches, feature flags, leaderboards, sessions.
- **Document (MongoDB, Firestore):** nested JSON trees, secondary indexes, aggregations. Great for product catalogs, profiles, content.
- **Wide-Column (Cassandra, ScyllaDB, Bigtable):** sparse sorted rows grouped by partition key. Great for messaging, telemetry, audit trails, IoT.
- **Graph (Neo4j, Neptune):** index-free adjacency makes multi-hop traversals (`friend-of-friend-of-friend`) fast where SQL recursive CTEs choke.

## Runnable example

```cypher
// Neo4j Cypher: 2-hop friend recommendations
MATCH (me:User {id: 'u1'})-[:FOLLOWS]->(:User)-[:FOLLOWS]->(rec:User)
WHERE NOT (me)-[:FOLLOWS]->(rec) AND rec <> me
RETURN rec.name, count(*) AS mutual ORDER BY mutual DESC LIMIT 10;
```

## Common pitfalls (watch out)

- **Watch out:** Don't reach for a graph DB for a simple 1-hop foreign key — PostgreSQL handles 1–2 joins effortlessly.

## Interview questions

<details><summary>Why are graph databases faster than SQL for deep relationship queries?</summary>
They store direct pointers between connected nodes (index-free adjacency), so traversing a hop is O(1) instead of joining massive index tables.
</details>

## Quick recap

- KV = O(1) by key. Document = nested JSON. Wide-column = huge writes. Graph = deep hops.
