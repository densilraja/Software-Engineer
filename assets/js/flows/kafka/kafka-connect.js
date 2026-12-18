FLOWS["kafka/kafka-connect"] = {
  "title": "Debezium CDC: database log → Kafka → search index",
  "nodes": [
    {
      "id": "app",
      "label": "Orders app",
      "sub": "UPDATE orders",
      "icon": "☕",
      "x": 110,
      "y": 120
    },
    {
      "id": "db",
      "label": "PostgreSQL",
      "sub": "WAL",
      "icon": "🐘",
      "x": 110,
      "y": 350
    },
    {
      "id": "src",
      "label": "Debezium source",
      "sub": "Connect worker",
      "icon": "🔌",
      "w": 180,
      "x": 380,
      "y": 350
    },
    {
      "id": "reg",
      "label": "Schema Registry",
      "sub": "Avro schemas",
      "icon": "📐",
      "w": 170,
      "x": 380,
      "y": 110
    },
    {
      "id": "topic",
      "label": "shop.public.orders",
      "sub": "change events",
      "icon": "📜",
      "w": 190,
      "x": 650,
      "y": 350
    },
    {
      "id": "sink",
      "label": "Elasticsearch sink",
      "sub": "connector",
      "icon": "🔌",
      "w": 180,
      "x": 650,
      "y": 110
    },
    {
      "id": "es",
      "label": "Search index",
      "icon": "🔎",
      "x": 900,
      "y": 230,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "CDC pipeline",
      "steps": [
        {
          "from": "app",
          "to": "db",
          "label": "UPDATE status='PAID'",
          "note": "The app just writes to its database as usual."
        },
        {
          "from": "db",
          "to": "src",
          "label": "read WAL (logical replication)",
          "note": "Debezium tails the write-ahead log — no polling, no app changes."
        },
        {
          "from": "src",
          "to": "reg",
          "label": "register schema",
          "note": "The event schema is registered / validated for compatibility."
        },
        {
          "from": "src",
          "to": "topic",
          "label": "{before, after, op:'u'}",
          "kind": "ok",
          "note": "Every committed change becomes an event."
        },
        {
          "from": "topic",
          "to": "sink",
          "label": "consume",
          "note": "A sink connector reads the topic…"
        },
        {
          "from": "sink",
          "to": "es",
          "label": "upsert doc",
          "kind": "ok",
          "note": "…and keeps the search index in sync."
        }
      ]
    }
  ]
};
