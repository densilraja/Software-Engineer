FLOWS["sre/chaos-engineering"] = {
  "title": "Injecting 500ms delay to verify circuit breaker",
  "nodes": [
    {
      "id": "ch",
      "label": "Chaos Mesh",
      "sub": "+500ms delay",
      "icon": "🧪",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "ord",
      "label": "order-api",
      "sub": "Resilience4j",
      "icon": "☕",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "rec",
      "label": "reco-svc",
      "sub": "non-critical",
      "icon": "🖥️",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "gr",
      "label": "Grafana",
      "sub": "steady state OK",
      "icon": "📊",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Controlled fault",
      "steps": [
        {
          "from": "ch",
          "to": "rec",
          "label": "inject +500ms",
          "kind": "warn",
          "note": "Simulates slow recommendations service for 2 minutes.",
          "vars": {
            "Fault": "+500ms",
            "Checkout": "OK"
          }
        },
        {
          "from": "ord",
          "to": "rec",
          "label": "timeout 200ms",
          "note": "Circuit breaker opens and skips recommendations cleanly.",
          "vars": {
            "Breaker": "OPEN"
          }
        },
        {
          "from": "ord",
          "to": "gr",
          "label": "0% checkout err",
          "kind": "ok",
          "note": "Steady state holds! Orders complete smoothly without reco-svc.",
          "vars": {
            "Errors": "0%"
          }
        }
      ]
    }
  ]
};
