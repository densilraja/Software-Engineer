FLOWS["microservices/api-gateway"] = {
  "title": "The gateway authenticates, limits, routes and aggregates",
  "nodes": [
    {
      "id": "mobile",
      "label": "Mobile app",
      "sub": "order screen",
      "icon": "📱",
      "x": 100,
      "y": 250
    },
    {
      "id": "gw",
      "label": "API Gateway / BFF",
      "sub": "Spring Cloud Gateway",
      "icon": "🚪",
      "w": 200,
      "x": 380,
      "y": 250
    },
    {
      "id": "auth",
      "label": "JWT check",
      "sub": "filter",
      "icon": "🔐",
      "x": 380,
      "y": 70
    },
    {
      "id": "limit",
      "label": "Rate limiter",
      "sub": "Redis token bucket",
      "icon": "🚦",
      "w": 170,
      "x": 380,
      "y": 430
    },
    {
      "id": "orders",
      "label": "order-service",
      "sub": "",
      "icon": "🧾",
      "w": 160,
      "x": 800,
      "y": 80
    },
    {
      "id": "ship",
      "label": "shipping-service",
      "sub": "",
      "icon": "🚚",
      "w": 170,
      "x": 800,
      "y": 250
    },
    {
      "id": "users",
      "label": "user-service",
      "sub": "",
      "icon": "👤",
      "w": 160,
      "x": 800,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Aggregate",
      "steps": [
        {
          "from": "mobile",
          "to": "gw",
          "label": "GET /bff/orders/42/screen",
          "note": "One request for the whole screen."
        },
        {
          "from": "gw",
          "to": "auth",
          "label": "validate JWT",
          "kind": "ok",
          "note": "Authentication happens once at the edge."
        },
        {
          "from": "gw",
          "to": "limit",
          "label": "token available?",
          "kind": "ok",
          "note": "Per-user rate limit."
        },
        {
          "from": "gw",
          "to": [
            "orders",
            "ship",
            "users"
          ],
          "label": "parallel calls",
          "note": "The BFF fans out to internal services (with timeouts)."
        },
        {
          "from": "gw",
          "to": "mobile",
          "label": "one compact JSON",
          "kind": "ok",
          "note": "Fewer round trips over the mobile network; internal topology stays hidden."
        }
      ]
    },
    {
      "name": "Rejected at edge",
      "steps": [
        {
          "from": "mobile",
          "to": "gw",
          "label": "250 req in 10 s",
          "kind": "warn",
          "note": "A buggy client loops."
        },
        {
          "from": "gw",
          "to": "limit",
          "label": "bucket empty",
          "kind": "err",
          "note": "Over the limit."
        },
        {
          "from": "gw",
          "to": "mobile",
          "label": "429 Too Many Requests",
          "kind": "err",
          "note": "Services never see the flood."
        }
      ]
    }
  ]
};
