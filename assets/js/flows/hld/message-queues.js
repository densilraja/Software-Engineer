FLOWS["hld/message-queues"] = {
  "title": "Placing an order without making the user wait for email and payment",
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
          "note": "Ravi places an order.",
          "vars": {
            "Order": "#9002",
            "Event": "-",
            "Charged": "no"
          }
        },
        {
          "from": "api",
          "to": "db",
          "label": "INSERT order + outbox row (one tx)",
          "note": "The event is saved in the same transaction as the order.",
          "vars": {
            "Event": "saved in outbox"
          }
        },
        {
          "from": "api",
          "to": "user",
          "label": "201 Created in 40 ms",
          "note": "Ravi sees the order screen at once."
        },
        {
          "from": "relay",
          "to": "db",
          "label": "read new outbox rows",
          "note": "A relay picks up the event."
        },
        {
          "from": "relay",
          "to": "broker",
          "label": "publish OrderPlaced",
          "note": "Delivered at least once.",
          "vars": {
            "Event": "in broker"
          }
        },
        {
          "from": "broker",
          "to": [
            "pay",
            "email"
          ],
          "label": "consume",
          "note": "Payment and email work on their own, each scaled by queue depth.",
          "kind": "ok",
          "vars": {
            "Charged": "yes"
          }
        }
      ]
    },
    {
      "name": "Duplicate delivery",
      "steps": [
        {
          "from": "broker",
          "to": "pay",
          "label": "OrderPlaced #9002",
          "note": "Payment charges the card.",
          "vars": {
            "Charged": "yes"
          }
        },
        {
          "at": "pay",
          "label": "crash before ack",
          "note": "The broker never got the ack.",
          "kind": "warn"
        },
        {
          "from": "broker",
          "to": "pay",
          "label": "redeliver #9002",
          "note": "At least once delivery means it comes again."
        },
        {
          "at": "pay",
          "label": "id seen before, skip",
          "note": "The dedupe check stops a double charge.",
          "kind": "ok",
          "vars": {
            "Charged": "yes (once)"
          }
        }
      ]
    }
  ]
};
