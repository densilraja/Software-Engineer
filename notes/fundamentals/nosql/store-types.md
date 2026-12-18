# NoSQL Store Types

> **Level:** Beginner · Match the data structure of your problem directly to the right NoSQL storage model.

## In one line

Match the data structure of your problem directly to the right NoSQL storage model.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **NoSQL Store Types**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Match the data structure of your problem directly to the right NoSQL storage model.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Query Pattern** → **Key-Value** (`lookup by ID`): Session / cache → Redis or DynamoDB.
2. **Query Pattern** → **Document** (`varying fields`): Catalog / CMS → MongoDB.
3. **Query Pattern** → **Wide-Column** (`100k writes/s`): Chat / IoT → Cassandra.
4. **Query Pattern** → **Graph** (`fraud ring`): Multi-hop graph → Neo4j.

## Small example

```cypher
// Neo4j Cypher: 2-hop friend recommendations
MATCH (me:User {id: 'u1'})-[:FOLLOWS]->(:User)-[:FOLLOWS]->(rec:User)
WHERE NOT (me)-[:FOLLOWS]->(rec) AND rec <> me
RETURN rec.name, count(*) AS mutual ORDER BY mutual DESC LIMIT 10;
```

**Expected output:** Runs cleanly and confirms the expected behaviour for NoSQL Store Types.

## Real project use

In a **modern e-commerce or chat app**, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly.

## Common mistakes

- Don't reach for a graph DB for a simple 1-hop foreign key: PostgreSQL handles 1–2 joins effortlessly.
- Skipping the basics of **NoSQL Store Types** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **NoSQL Store Types** locally.

## Interview corner

<details><summary>Why are graph databases faster than SQL for deep relationship queries?</summary>
They store direct pointers between connected nodes (index-free adjacency), so traversing a hop is O(1) instead of joining massive index tables.
</details>

<details><summary>Explain NoSQL Store Types in simple words.</summary>
Match the data structure of your problem directly to the right NoSQL storage model. Think of it like this: Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and…
</details>

<details><summary>When would you use NoSQL Store Types in a real backend project?</summary>
In a modern e-commerce or chat app, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Match the data structure of your problem directly to the right NoSQL storage model.
- KV = O(1) by key. Document = nested JSON. Wide-column = huge writes. Graph = deep hops.
- **Key-Value (Redis, DynamoDB):** simplest `O(1)` lookup by key. Great for caches, feature flags, leaderboards, sessions.
- **Document (MongoDB, Firestore):** nested JSON trees, secondary indexes, aggregations. Great for product catalogs, profiles, content.
- **Wide-Column (Cassandra, ScyllaDB, Bigtable):** sparse sorted rows grouped by partition key. Great for messaging, telemetry, audit trails, IoT.
