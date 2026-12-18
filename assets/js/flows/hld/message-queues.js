FLOWS["hld/message-queues"] = {
  "title": "Order placement with an outbox, a queue and idempotent consumers",
  "nodes": [
    {
      "id": "user",
      "label": "User",
      "sub": "Place order",
      "icon": "🧑",
      "x": 90,
      "y": 250
    },
    {
      "id": "api",
      "label": "Order API",
      "sub": "",
      "icon": "🛒",
      "x": 300,
      "y": 250
    },
    {
      "id": "db",
      "label": "DB",
      "sub": "orders + outbox",
      "icon": "🗄️",
      "x": 300,
      "y": 440
    },
    {
      "id": "relay",
      "label": "Outbox relay",
      "sub": "polls / CDC",
      "icon": "🔁",
      "w": 160,
      "x": 540,
      "y": 440
    },
    {
      "id": "broker",
      "label": "Broker",
      "sub": "order-events",
      "icon": "📬",
      "x": 540,
      "y": 250
    },
    {
      "id": "pay",
      "label": "Payment consumer",
      "sub": "dedup table",
      "icon": "💳",
      "w": 180,
      "x": 850,
      "y": 120
    },
    {
      "id": "email",
      "label": "Email consumer",
      "sub": "",
      "icon": "✉️",
      "w": 170,
      "x": 850,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Async flow",
      "steps": [
        {
          "from": "user",
          "to": "api",
          "label": "POST /orders",
          "note": "The user doesn't wait for payment and email."
        },
        {
          "from": "api",
          "to": "db",
          "label": "INSERT order + outbox row (1 tx)",
          "note": "The event is stored atomically with the order."
        },
        {
          "from": "api",
          "to": "user",
          "label": "201 Created (40 ms)",
          "kind": "ok",
          "note": "Fast response."
        },
        {
          "from": "relay",
          "to": "db",
          "label": "read new outbox rows",
          "note": "A relay (or Debezium CDC) picks up the event."
        },
        {
          "from": "relay",
          "to": "broker",
          "label": "publish OrderPlaced",
          "note": "Delivered at least once."
        },
        {
          "from": "broker",
          "to": [
            "pay",
            "email"
          ],
          "label": "consume",
          "kind": "ok",
          "note": "Each consumer works independently and scales on queue depth."
        }
      ]
    },
    {
      "name": "Duplicate",
      "steps": [
        {
          "from": "broker",
          "to": "pay",
          "label": "OrderPlaced #9002",
          "note": "Payment charges the card."
        },
        {
          "at": "pay",
          "label": "crash before ack",
          "kind": "err",
          "note": "The broker never got the acknowledgment."
        },
        {
          "from": "broker",
          "to": "pay",
          "label": "redeliver #9002",
          "kind": "warn",
          "note": "At-least-once delivery means a duplicate."
        },
        {
          "at": "pay",
          "label": "message id seen → skip",
          "kind": "ok",
          "note": "The idempotency check prevents a double charge."
        }
      ]
    }
  ]
};
