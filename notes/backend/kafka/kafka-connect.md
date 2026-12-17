# Kafka Connect & CDC

> **Kafka Connect** moves data between Kafka and other systems using **connectors** — configuration instead of code. **Source** connectors bring data in (databases, S3), **sink** connectors push it out (Elasticsearch, S3, Snowflake). **Debezium** is the standard source for **change data capture (CDC)**.

## Architecture
- Connect **workers** run in a cluster (distributed mode) and store configs, offsets and status in Kafka topics.
- A **connector** is split into **tasks** that run on workers.
- **Converters** (JSON, Avro, Protobuf) serialize data; **SMTs** (single message transforms) do light per-record changes.

## Debezium MySQL/Postgres source
```json
{
  "name": "orders-cdc",
  "config": {
    "connector.class": "io.debezium.connector.postgresql.PostgresConnector",
    "database.hostname": "orders-db",
    "database.dbname": "orders",
    "database.user": "debezium",
    "database.password": "${file:/secrets/db.properties:password}",
    "topic.prefix": "shop",
    "table.include.list": "public.orders,public.outbox",
    "plugin.name": "pgoutput"
  }
}
```
```bash
curl -X POST -H 'Content-Type: application/json' --data @orders-cdc.json http://connect:8083/connectors
```
Debezium reads the **write-ahead log** (Postgres WAL / MySQL binlog), so every insert/update/delete becomes an event in `shop.public.orders` with `before`, `after`, and `op` fields — without changing application code or polling.

## Sink example
Elasticsearch sink: `topics=shop.public.orders` → search index kept in sync.

## Schema Registry
Stores Avro/Protobuf/JSON schemas with compatibility rules (BACKWARD, FORWARD, FULL). Producers register schemas; consumers fetch by ID in the message. Prevents a producer change from breaking consumers.

## Use cases
- **Outbox pattern**: app writes business row + outbox row in one DB transaction; Debezium publishes the outbox → reliable events.
- Sync DB → search index / cache / data warehouse.
- Migrate from a monolith DB to microservices.

## Interview questions
<details><summary>Why use CDC instead of publishing events from code?</summary>CDC captures every committed change from the database log, so it can't drift from the DB (no dual-write problem) and needs no app changes; with the outbox pattern you control the event shape.</details>
<details><summary>What does Schema Registry protect against?</summary>Incompatible schema changes: it rejects producer schemas that violate the configured compatibility mode, so existing consumers keep working.</details>

## Quick recap
Connect = configured pipelines (source/sink, tasks, converters). Debezium tails the DB log for CDC. Schema Registry guards compatibility.
