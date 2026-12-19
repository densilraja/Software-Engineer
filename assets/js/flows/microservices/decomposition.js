FLOWS["microservices/decomposition"] = {
  "title": "Splitting notifications out of the food app monolith (strangler pattern)",
  "nodes": [
    {
      "id": "client",
      "label": "App users",
      "sub": "all requests",
      "icon": "📱",
      "x": 110,
      "y": 260
    },
    {
      "id": "gw",
      "label": "Gateway",
      "sub": "routing rules",
      "icon": "🚪",
      "x": 330,
      "y": 260
    },
    {
      "id": "mono",
      "label": "Monolith",
      "sub": "orders, menu, payments, emails",
      "icon": "🏚️",
      "x": 580,
      "y": 120,
      "w": 200
    },
    {
      "id": "monodb",
      "label": "Shared DB",
      "sub": "140 tables",
      "icon": "🗄️",
      "x": 850,
      "y": 120
    },
    {
      "id": "notify",
      "label": "notification-service",
      "sub": "new",
      "icon": "🔔",
      "x": 580,
      "y": 400
    },
    {
      "id": "notifydb",
      "label": "notify DB",
      "sub": "templates, logs",
      "icon": "🗄️",
      "x": 850,
      "y": 400
    },
    {
      "id": "events",
      "label": "Kafka",
      "sub": "OrderPlaced",
      "icon": "📨",
      "x": 330,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Before: one big app",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "every request",
          "note": "The team first puts a gateway in front of the old app. Users notice nothing.",
          "vars": {
            "Services": "1",
            "Deploy_time": "45 min"
          }
        },
        {
          "from": "gw",
          "to": "mono",
          "label": "everything",
          "note": "Orders, menu, payments and emails all live in one deployable. A typo in the email template code needs a full 45 minute release."
        },
        {
          "from": "mono",
          "to": "monodb",
          "label": "shared tables",
          "note": "Every team writes to the same 140 tables, so one slow email query can lock rows the order flow needs.",
          "kind": "warn"
        }
      ]
    },
    {
      "name": "Strangle notifications",
      "steps": [
        {
          "at": "notify",
          "label": "build notification-service",
          "note": "The team extracts one clear part first: sending order emails, SMS and push. It gets its own small database.",
          "vars": {
            "Services": "2",
            "Deploy_time": "4 min"
          }
        },
        {
          "from": "gw",
          "to": "notify",
          "label": "/notifications/* to new service",
          "note": "The gateway now sends notification APIs to the new service. The old code is still there as a fallback."
        },
        {
          "from": "mono",
          "to": "events",
          "label": "publish OrderPlaced",
          "note": "Instead of sending emails itself, the monolith now just publishes an event when an order is placed."
        },
        {
          "from": "events",
          "to": "notify",
          "label": "consume OrderPlaced",
          "note": "notification-service sends \"Your biryani is on the way\". It can be released 20 times a day without touching orders."
        },
        {
          "from": "notify",
          "to": "notifydb",
          "label": "own data",
          "note": "No shared tables. If notifications break, orders keep working.",
          "kind": "ok"
        }
      ]
    }
  ]
};
