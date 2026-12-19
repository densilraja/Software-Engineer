FLOWS["zepto-platform/idempotency"] = {
  "title": "A flaky network during checkout",
  "nodes": [
    {
      "id": "app",
      "label": "Mobile app",
      "sub": "key k-81f2",
      "icon": "📱",
      "x": 100,
      "y": 260
    },
    {
      "id": "net",
      "label": "Network",
      "sub": "drops response",
      "icon": "📶",
      "x": 330,
      "y": 260
    },
    {
      "id": "api",
      "label": "OrderService",
      "sub": "placeOrder",
      "icon": "⚙️",
      "x": 580,
      "y": 260
    },
    {
      "id": "idem",
      "label": "idempotency_records",
      "sub": "k-81f2 -> 42",
      "icon": "🔑",
      "x": 840,
      "y": 140,
      "w": 180
    },
    {
      "id": "ord",
      "label": "orders",
      "sub": "#42",
      "icon": "📋",
      "x": 840,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Retry after a timeout",
      "steps": [
        {
          "from": "app",
          "to": "net",
          "label": "POST /orders key k-81f2",
          "note": "The user taps Place order."
        },
        {
          "from": "net",
          "to": "api",
          "label": "request arrives",
          "note": "The server receives it."
        },
        {
          "from": "api",
          "to": "ord",
          "label": "create order 42",
          "note": "Stock reserved, order saved."
        },
        {
          "from": "api",
          "to": "idem",
          "label": "save k-81f2 -> 42",
          "note": "Same transaction as the order.",
          "kind": "ok"
        },
        {
          "from": "api",
          "to": "net",
          "label": "201 Created",
          "note": "The response is sent..."
        },
        {
          "at": "net",
          "label": "connection lost",
          "note": "...but the phone switches from Wi-Fi to 4G and never gets it.",
          "kind": "err"
        },
        {
          "from": "app",
          "to": "api",
          "label": "retry with k-81f2",
          "note": "The app retries automatically with the same key."
        },
        {
          "from": "api",
          "to": "idem",
          "label": "found 42",
          "note": "The key is known."
        },
        {
          "from": "api",
          "to": "app",
          "label": "201, order 42 again",
          "note": "Same order, no second charge, no second reservation.",
          "kind": "ok"
        }
      ]
    }
  ]
};
