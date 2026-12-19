FLOWS["zepto-flows/events-and-notifications"] = {
  "title": "An order placed event, after commit",
  "nodes": [
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "publishEvent",
      "icon": "⚙️",
      "x": 120,
      "y": 260
    },
    {
      "id": "tx",
      "label": "Transaction",
      "sub": "commit?",
      "icon": "🔒",
      "x": 340,
      "y": 260
    },
    {
      "id": "bus",
      "label": "Spring events",
      "sub": "dispatcher",
      "icon": "📣",
      "x": 560,
      "y": 260
    },
    {
      "id": "pool",
      "label": "zepto-async pool",
      "sub": "MDC copied",
      "icon": "🧵",
      "x": 760,
      "y": 120
    },
    {
      "id": "mail",
      "label": "SMTP",
      "sub": "retry",
      "icon": "✉️",
      "x": 900,
      "y": 260
    },
    {
      "id": "sse",
      "label": "SSE push",
      "sub": "live",
      "icon": "📡",
      "x": 760,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Commit succeeds",
      "steps": [
        {
          "from": "svc",
          "to": "tx",
          "label": "publish OrderPlacedEvent",
          "note": "The event is registered with the transaction, not delivered yet."
        },
        {
          "from": "tx",
          "to": "bus",
          "label": "COMMIT",
          "note": "The order is now permanently saved.",
          "kind": "ok"
        },
        {
          "from": "bus",
          "to": "pool",
          "label": "AFTER_COMMIT listeners",
          "note": "Listeners are handed to the async pool; the HTTP response returns immediately."
        },
        {
          "from": "pool",
          "to": "mail",
          "label": "order placed email",
          "note": "Template rendered, sent by SMTP with retry and backoff.",
          "kind": "ok"
        },
        {
          "from": "bus",
          "to": "sse",
          "label": "status change",
          "note": "The SSE listener pushes to any open tracking page."
        }
      ]
    },
    {
      "name": "Transaction rolls back",
      "steps": [
        {
          "from": "svc",
          "to": "tx",
          "label": "INSUFFICIENT_STOCK",
          "note": "The order fails after the event was published.",
          "kind": "err"
        },
        {
          "at": "tx",
          "label": "ROLLBACK",
          "note": "AFTER_COMMIT listeners never run, so no email about an order that does not exist.",
          "kind": "ok"
        }
      ]
    }
  ]
};
