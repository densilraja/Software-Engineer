FLOWS["microservices/communication"] = {
  "title": "A synchronous chain fails; the event-driven version doesn't",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "place order",
      "icon": "🧑",
      "x": 90,
      "y": 250
    },
    {
      "id": "order",
      "label": "Order service",
      "sub": "",
      "icon": "🛒",
      "w": 160,
      "x": 320,
      "y": 250
    },
    {
      "id": "inv",
      "label": "Inventory",
      "sub": "gRPC",
      "icon": "📦",
      "x": 580,
      "y": 80
    },
    {
      "id": "pay",
      "label": "Payment",
      "sub": "REST",
      "icon": "💳",
      "x": 580,
      "y": 250
    },
    {
      "id": "email",
      "label": "Email",
      "sub": "slow / down",
      "icon": "✉️",
      "x": 580,
      "y": 420
    },
    {
      "id": "broker",
      "label": "Broker",
      "sub": "OrderPlaced",
      "icon": "📬",
      "x": 850,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "All synchronous",
      "steps": [
        {
          "from": "client",
          "to": "order",
          "label": "POST /orders",
          "note": "The order service calls every dependency in sequence."
        },
        {
          "from": "order",
          "to": "inv",
          "label": "Reserve (20 ms)",
          "kind": "ok",
          "note": "GRPC call succeeds."
        },
        {
          "from": "order",
          "to": "pay",
          "label": "Charge (300 ms)",
          "kind": "ok",
          "note": "Payment succeeds."
        },
        {
          "from": "order",
          "to": "email",
          "label": "Send receipt…",
          "kind": "err",
          "note": "The email service is down: timeout after 5 s."
        },
        {
          "from": "order",
          "to": "client",
          "label": "500 after 5.3 s",
          "kind": "err",
          "note": "A non-essential dependency failed the whole order."
        }
      ]
    },
    {
      "name": "Events for side effects",
      "steps": [
        {
          "from": "client",
          "to": "order",
          "label": "POST /orders",
          "note": "Only steps that must succeed now stay synchronous."
        },
        {
          "from": "order",
          "to": "pay",
          "label": "Charge",
          "kind": "ok",
          "note": "The user needs the payment result now."
        },
        {
          "from": "order",
          "to": "broker",
          "label": "publish OrderPlaced",
          "note": "Everything else reacts to the event."
        },
        {
          "from": "order",
          "to": "client",
          "label": "201 in 350 ms",
          "kind": "ok",
          "note": "Fast and independent of email."
        },
        {
          "from": "broker",
          "to": "email",
          "label": "deliver when back up",
          "kind": "warn",
          "note": "The receipt is sent later; nothing is lost."
        },
        {
          "from": "broker",
          "to": "inv",
          "label": "update stock projections",
          "note": "New consumers can subscribe without changing the order service."
        }
      ]
    }
  ]
};
