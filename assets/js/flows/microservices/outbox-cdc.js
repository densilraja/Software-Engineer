FLOWS["microservices/outbox-cdc"] = {
  "title": "Making sure \"order placed\" always reaches the restaurant",
  "nodes": [
    {
      "id": "svc",
      "label": "order-service",
      "sub": "orders",
      "icon": "🧾",
      "x": 120,
      "y": 260
    },
    {
      "id": "orders",
      "label": "orders table",
      "sub": "#48213",
      "icon": "🗄️",
      "x": 360,
      "y": 120
    },
    {
      "id": "outbox",
      "label": "outbox table",
      "sub": "events to send",
      "icon": "📤",
      "x": 360,
      "y": 400
    },
    {
      "id": "wal",
      "label": "MySQL binlog",
      "sub": "change log",
      "icon": "📜",
      "x": 600,
      "y": 400
    },
    {
      "id": "debezium",
      "label": "Debezium",
      "sub": "CDC",
      "icon": "🔁",
      "x": 600,
      "y": 120
    },
    {
      "id": "kafka",
      "label": "Kafka",
      "sub": "order-events",
      "icon": "📨",
      "x": 840,
      "y": 120
    },
    {
      "id": "consumer",
      "label": "restaurant-service",
      "sub": "gets the order",
      "icon": "🍛",
      "x": 840,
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
          "label": "INSERT order #48213",
          "note": "Same database transaction...",
          "vars": {
            "Order_saved": "yes",
            "Event_saved": "no",
            "Restaurant_knows": "no"
          }
        },
        {
          "from": "svc",
          "to": "outbox",
          "label": "INSERT OrderPlaced; COMMIT",
          "note": "...so the order and its event are saved together, or neither is.",
          "vars": {
            "Event_saved": "yes"
          }
        },
        {
          "from": "outbox",
          "to": "wal",
          "label": "written to binlog",
          "note": "Every committed change lands in MySQL's binlog."
        },
        {
          "from": "debezium",
          "to": "wal",
          "label": "read binlog",
          "note": "Debezium tails the log, no polling queries on the table."
        },
        {
          "from": "debezium",
          "to": "kafka",
          "label": "publish OrderPlaced",
          "note": "Sent at least once, even if Debezium restarts in the middle."
        },
        {
          "from": "kafka",
          "to": "consumer",
          "label": "deliver",
          "note": "The restaurant tablet rings. Duplicates are ignored by event id.",
          "kind": "ok",
          "vars": {
            "Restaurant_knows": "yes"
          }
        }
      ]
    },
    {
      "name": "Without outbox: the lost order",
      "steps": [
        {
          "from": "svc",
          "to": "orders",
          "label": "INSERT order; COMMIT",
          "note": "Ravi's order is saved and he is charged.",
          "vars": {
            "Order_saved": "yes",
            "Event_saved": "no",
            "Restaurant_knows": "no"
          }
        },
        {
          "at": "svc",
          "label": "pod restarts before kafka.send()",
          "note": "A deploy kills the pod between the two writes.",
          "kind": "err"
        },
        {
          "at": "kafka",
          "label": "no OrderPlaced",
          "note": "The restaurant never hears about it. Ravi waits an hour for food that was never cooked.",
          "kind": "err"
        }
      ]
    }
  ]
};
