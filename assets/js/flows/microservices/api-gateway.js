FLOWS["microservices/api-gateway"] = {
  "title": "Opening the \"Track order\" screen through the gateway",
  "nodes": [
    {
      "id": "mobile",
      "label": "Ravi's app",
      "sub": "Track order",
      "icon": "📱",
      "x": 110,
      "y": 260
    },
    {
      "id": "gw",
      "label": "API Gateway / BFF",
      "sub": "one entry",
      "icon": "🚪",
      "x": 360,
      "y": 260
    },
    {
      "id": "auth",
      "label": "JWT check",
      "sub": "who is this?",
      "icon": "🪪",
      "x": 360,
      "y": 80
    },
    {
      "id": "limit",
      "label": "Rate limiter",
      "sub": "100 req/min",
      "icon": "🚦",
      "x": 360,
      "y": 440
    },
    {
      "id": "orders",
      "label": "order-service",
      "sub": "status",
      "icon": "🧾",
      "x": 680,
      "y": 100
    },
    {
      "id": "ship",
      "label": "delivery-service",
      "sub": "rider location",
      "icon": "🛵",
      "x": 680,
      "y": 260
    },
    {
      "id": "users",
      "label": "user-service",
      "sub": "saved address",
      "icon": "👤",
      "x": 680,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "One screen, one call",
      "steps": [
        {
          "from": "mobile",
          "to": "gw",
          "label": "GET /bff/orders/48213/track",
          "note": "Ravi opens the tracking screen. The app makes one call, not three.",
          "vars": {
            "User": "ravi",
            "Calls_from_phone": "1"
          }
        },
        {
          "from": "gw",
          "to": "auth",
          "label": "validate JWT",
          "note": "The gateway checks Ravi's token once, at the edge. Services behind it trust the user id it passes on."
        },
        {
          "from": "gw",
          "to": "limit",
          "label": "within limit?",
          "note": "Ravi has made 14 requests this minute, well under 100.",
          "vars": {
            "Requests_this_min": "14"
          }
        },
        {
          "from": "gw",
          "to": [
            "orders",
            "ship",
            "users"
          ],
          "label": "3 calls in parallel",
          "note": "The BFF asks order, delivery and user services at the same time, each with a 300 ms timeout.",
          "vars": {
            "Internal_calls": "3"
          }
        },
        {
          "from": "gw",
          "to": "mobile",
          "label": "one JSON: Out for delivery, rider 1.2 km away",
          "note": "The phone gets exactly what the screen needs. Fewer round trips matter on a weak 4G signal.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "A buggy app loops",
      "steps": [
        {
          "from": "mobile",
          "to": "gw",
          "label": "250 requests in 10 s",
          "note": "A bug in an old app version refreshes the screen in a tight loop.",
          "vars": {
            "User": "old-app-user",
            "Requests_this_min": "250"
          }
        },
        {
          "from": "gw",
          "to": "limit",
          "label": "bucket empty",
          "note": "The limit for this user is used up.",
          "kind": "warn"
        },
        {
          "from": "gw",
          "to": "mobile",
          "label": "429 Too Many Requests",
          "note": "The flood stops at the gateway. order-service never sees it, so other users are not slowed down.",
          "kind": "ok"
        }
      ]
    }
  ]
};
