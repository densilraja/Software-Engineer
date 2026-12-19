FLOWS["zepto-platform/outbox-pattern"] = {
  "title": "Refund through the outbox",
  "nodes": [
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "cancel paid order",
      "icon": "⚙️",
      "x": 120,
      "y": 260,
      "w": 160
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "orders + outbox",
      "icon": "🗄️",
      "x": 380,
      "y": 260
    },
    {
      "id": "relay",
      "label": "OutboxRelayJob",
      "sub": "every 5 s",
      "icon": "⏱️",
      "x": 620,
      "y": 120
    },
    {
      "id": "handler",
      "label": "RefundOutboxHandler",
      "sub": "refundOrder",
      "icon": "💸",
      "x": 620,
      "y": 400,
      "w": 170
    },
    {
      "id": "rzp",
      "label": "Razorpay",
      "sub": "refund API",
      "icon": "🏦",
      "x": 880,
      "y": 400
    },
    {
      "id": "dlq",
      "label": "DEAD_LETTER",
      "sub": "after 5 tries",
      "icon": "☠️",
      "x": 880,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "svc",
          "to": "db",
          "label": "UPDATE order + INSERT outbox",
          "note": "Both rows commit together, or neither does."
        },
        {
          "from": "relay",
          "to": "db",
          "label": "SELECT pending due",
          "note": "The relay finds the PENDING row."
        },
        {
          "from": "relay",
          "to": "handler",
          "label": "handle(json)",
          "note": "The handler for ORDER_REFUND_REQUESTED parses the payload."
        },
        {
          "from": "handler",
          "to": "rzp",
          "label": "refund",
          "note": "Razorpay accepts the refund."
        },
        {
          "from": "relay",
          "to": "db",
          "label": "PROCESSED",
          "note": "The row is marked processed; zepto.outbox.processed goes up.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Razorpay keeps failing",
      "steps": [
        {
          "from": "handler",
          "to": "rzp",
          "label": "refund",
          "note": "Razorpay returns 5xx.",
          "kind": "err"
        },
        {
          "from": "relay",
          "to": "db",
          "label": "attempts + 1, next_attempt_at later",
          "note": "The error is saved and the event waits before the next try.",
          "kind": "warn"
        },
        {
          "from": "relay",
          "to": "dlq",
          "label": "5th failure",
          "note": "After 5 attempts it becomes DEAD_LETTER and the dead letter counter alerts on Grafana.",
          "kind": "err"
        }
      ]
    }
  ]
};
