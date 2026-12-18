FLOWS["microservices/outbox-cdc"] = {
  "title": "Dual write losing an event vs the outbox with Debezium",
  "nodes": [
    {
      "id": "svc",
      "label": "Order service",
      "sub": "@Transactional",
      "icon": "🛒",
      "w": 170,
      "x": 120,
      "y": 250
    },
    {
      "id": "orders",
      "label": "orders table",
      "sub": "",
      "icon": "🧾",
      "w": 160,
      "x": 420,
      "y": 100
    },
    {
      "id": "outbox",
      "label": "outbox table",
      "sub": "same DB",
      "icon": "📤",
      "w": 160,
      "x": 420,
      "y": 400
    },
    {
      "id": "wal",
      "label": "DB WAL",
      "sub": "transaction log",
      "icon": "📜",
      "x": 680,
      "y": 400
    },
    {
      "id": "debezium",
      "label": "Debezium CDC",
      "sub": "Kafka Connect",
      "icon": "🛰️",
      "w": 170,
      "x": 680,
      "y": 250
    },
    {
      "id": "kafka",
      "label": "Kafka",
      "sub": "order-events",
      "icon": "📬",
      "x": 900,
      "y": 100
    },
    {
      "id": "consumer",
      "label": "Payment consumer",
      "sub": "idempotent",
      "icon": "💳",
      "w": 180,
      "x": 890,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Outbox + CDC",
      "steps": [
        {
          "from": "svc",
          "to": "orders",
          "label": "INSERT order",
          "note": "Same local transaction…"
        },
        {
          "from": "svc",
          "to": "outbox",
          "label": "INSERT OrderPlaced; COMMIT",
          "kind": "ok",
          "note": "…both rows commit atomically, or neither does."
        },
        {
          "from": "outbox",
          "to": "wal",
          "label": "change recorded in log",
          "note": "Every committed change is in the write-ahead log."
        },
        {
          "from": "debezium",
          "to": "wal",
          "label": "tail log",
          "note": "CDC streams new outbox rows without polling queries."
        },
        {
          "from": "debezium",
          "to": "kafka",
          "label": "publish OrderPlaced",
          "kind": "ok",
          "note": "Guaranteed to be published eventually (at least once)."
        },
        {
          "from": "kafka",
          "to": "consumer",
          "label": "deliver",
          "kind": "ok",
          "note": "The consumer dedupes by event id in case of redelivery."
        }
      ]
    },
    {
      "name": "Dual write fails",
      "steps": [
        {
          "from": "svc",
          "to": "orders",
          "label": "INSERT order; COMMIT",
          "kind": "ok",
          "note": "The order is saved."
        },
        {
          "at": "svc",
          "label": "💥 crash before kafka.send()",
          "kind": "err",
          "note": "The process dies between the two writes."
        },
        {
          "at": "kafka",
          "label": "no OrderPlaced event",
          "kind": "err",
          "note": "Payment never happens: an order stuck forever."
        }
      ]
    }
  ]
};
