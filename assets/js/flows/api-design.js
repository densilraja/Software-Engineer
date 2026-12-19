FLOWS["api-design"] = {
  "title": "The life of Ravi's POST /v1/orders call",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "web / mobile",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "gw",
      "label": "API Gateway",
      "sub": "auth + rate limit",
      "icon": "🔀",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "svc",
      "label": "order API",
      "sub": "validate + idem",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "ACID + cursor",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Create order",
      "steps": [
        {
          "from": "c",
          "to": "gw",
          "label": "POST /v1/orders + Idempotency-Key",
          "note": "The app sends the cart (2 Chicken Biryani), a Bearer token and a unique key for this tap.",
          "vars": {
            "Order": "-",
            "Status_code": "-"
          }
        },
        {
          "from": "gw",
          "to": "svc",
          "label": "auth, rate limit, X-Request-Id",
          "note": "The gateway checks the token and limit and adds a request id for tracing."
        },
        {
          "from": "svc",
          "to": "db",
          "label": "INSERT order + idempotency key",
          "note": "The order and the key are saved together.",
          "vars": {
            "Order": "#48213"
          }
        },
        {
          "from": "svc",
          "to": "c",
          "label": "201 Created, Location: /v1/orders/48213",
          "note": "The app shows the order screen using the returned JSON.",
          "kind": "ok",
          "vars": {
            "Status_code": "201"
          }
        }
      ]
    }
  ]
};
