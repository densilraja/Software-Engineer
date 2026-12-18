# Choosing the Right Database

> **Level:** Beginner · A practical interview & architecture checklist to pick between PostgreSQL, Redis, MongoDB, Cassandra, Elasticsearch and Neo4j without over-engineering.

## In one line

A practical interview & architecture checklist to pick between PostgreSQL, Redis, MongoDB, Cassandra, Elasticsearch and Neo4j without over-engineering.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025'—instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Choosing the Right Database**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A practical interview & architecture checklist to pick between PostgreSQL, Redis, MongoDB, Cassandra, Elasticsearch and Neo4j without over-engineering.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **New Service** → **Need ACID?** (`check patterns`): Check read/write ratio, consistency, joins and growth.
2. **Need ACID?** → **PostgreSQL** (`Yes (90%)`): PostgreSQL covers most applications cleanly.
3. **Need ACID?** → **NoSQL** (`Massive scale`): Choose Redis, MongoDB, Cassandra or Neo4j to match the bottleneck.

## Small example

```text
Interview golden sentence:
"I'll start with PostgreSQL for strong ACID guarantees and simple operations,
add Redis for hot-key caching, and only introduce Cassandra if write throughput
outgrows a single primary."
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Choosing the Right Database.

## Real project use

In a **modern e-commerce or chat app**, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly.

## Common mistakes

- Skipping the basics of **Choosing the Right Database** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Choosing the Right Database** locally.
- Copying a snippet from the internet without checking how **Choosing the Right Database** behaves under real production load.

## Interview corner

<details><summary>Would you use MongoDB or PostgreSQL for a banking ledger?</summary>
PostgreSQL — strict schema, foreign keys, CHECK constraints, and battle-tested multi-row ACID isolation are essential for double-entry accounting.
</details>

<details><summary>Explain Choosing the Right Database in simple words.</summary>
A practical interview & architecture checklist to pick between PostgreSQL, Redis, MongoDB, Cassandra, Elasticsearch and Neo4j without over-engineering.
</details>

<details><summary>When would you use Choosing the Right Database in a real backend project?</summary>
In a modern e-commerce or chat app, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** A practical interview & architecture checklist to pick between PostgreSQL, Redis, MongoDB, Cassandra, Elasticsearch and Neo4j without over-engineering.
- Default to PostgreSQL; add Redis for speed; add specialized NoSQL only for proven bottlenecks.
- Every extra database you add brings its own backups, upgrades, monitoring, failover and on-call burden — keep the stack as small as possible.
- **Watch out:** Skipping the basics of Choosing the Right Database and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `check patterns` and finishes at `Massive scale`.
