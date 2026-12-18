# Kafka Connect & CDC

> **Level:** Advanced · Kafka Connect moves data between Kafka and other systems using connectors: configuration instead of code.

## In one line

Kafka Connect moves data between Kafka and other systems using connectors: configuration instead of code.

## Real-life analogy

Think of Kafka like a high-speed airport luggage belt with multiple lanes: bags drop on fast and every flight crew picks up its own at its own pace.

## Why it exists

- **Without it:** Without **Kafka Connect & CDC**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Kafka Connect moves data between Kafka and other systems using connectors: configuration instead of code.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Orders app** → **PostgreSQL** (`UPDATE status='PAID'`): The app just writes to its database as usual.
2. **PostgreSQL** → **Debezium source** (`read WAL (logical replication)`): Debezium tails the write-ahead log, no polling, no app changes.
3. **Debezium source** → **Schema Registry** (`register schema`): The event schema is registered / validated for compatibility.
4. **Debezium source** → **shop.public.orders** (`{before, after, op:'u'}`): Every committed change becomes an event.
5. **shop.public.orders** → **Elasticsearch sink** (`consume`): A sink connector reads the topic…
6. **Elasticsearch sink** → **Search index** (`upsert doc`): …and keeps the search index in sync.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Debezium MySQL/Postgres source

```bash
curl -X POST -H 'Content-Type: application/json' --data @orders-cdc.json http://connect:8083/connectors
```
Debezium reads the **write-ahead log** (Postgres WAL / MySQL binlog), so every insert/update/delete becomes an event in `shop.public.orders` with `before`, `after`, and `op` fields: without changing application code or polling.

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Kafka Connect & CDC** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Kafka Connect & CDC** locally.
- Copying a snippet from the internet without checking how **Kafka Connect & CDC** behaves under real production load.

## Interview corner

<details><summary>Why use CDC instead of publishing events from code?</summary>
CDC captures every committed change from the database log, so it can't drift from the DB (no dual-write problem) and needs no app changes; with the outbox pattern you control the event shape.
</details>

<details><summary>What does Schema Registry protect against?</summary>
Incompatible schema changes: it rejects producer schemas that violate the configured compatibility mode, so existing consumers keep working.
</details>

<details><summary>Explain Kafka Connect & CDC in simple words.</summary>
Kafka Connect moves data between Kafka and other systems using connectors: configuration instead of code. Think of it like this: Think of Kafka like a high-speed airport luggage belt with multiple lanes: bags drop on fast and every flight crew picks up its own at its own pace.
</details>

## Quick revision

- **What it is:** Kafka Connect moves data between Kafka and other systems using connectors: configuration instead of code.
- Connect **workers** run in a cluster (distributed mode) and store configs, offsets and status in Kafka topics.
- A **connector** is split into **tasks** that run on workers.
- **Converters** (JSON, Avro, Protobuf) serialize data; **SMTs** (single message transforms) do light per-record changes.
- **Outbox pattern**: app writes business row + outbox row in one DB transaction; Debezium publishes the outbox → reliable events.
