FLOWS["api-design"] = {
  "title": "Modern API request lifecycle",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "web / mobile",
      "icon": "💻",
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
      "label": "Order API",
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
          "label": "POST /v1/orders",
          "note": "Client sends request with Bearer token and Idempotency-Key."
        },
        {
          "from": "gw",
          "to": "svc",
          "label": "route & check",
          "note": "Gateway validates JWT, checks rate limit, attaches X-Request-Id."
        },
        {
          "from": "svc",
          "to": "db",
          "label": "INSERT order",
          "note": "Service saves order and records the idempotency key."
        },
        {
          "from": "svc",
          "to": "c",
          "label": "201 Created",
          "kind": "ok",
          "note": "Returns Location header and created resource JSON."
        }
      ]
    }
  ]
};
