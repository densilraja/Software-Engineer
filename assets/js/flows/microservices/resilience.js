FLOWS["microservices/resilience"] = {
  "title": "A circuit breaker opening, failing fast and recovering",
  "nodes": [
    {
      "id": "client",
      "label": "Product page",
      "sub": "needs stock",
      "icon": "🛍️",
      "w": 160,
      "x": 100,
      "y": 250
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "Resilience4j",
      "icon": "🛒",
      "w": 160,
      "x": 340,
      "y": 250
    },
    {
      "id": "cb",
      "label": "Circuit breaker",
      "sub": "CLOSED",
      "icon": "🔌",
      "w": 170,
      "x": 600,
      "y": 120
    },
    {
      "id": "fallback",
      "label": "Fallback",
      "sub": "\"check availability\"",
      "icon": "🪂",
      "w": 190,
      "x": 600,
      "y": 400
    },
    {
      "id": "inv",
      "label": "inventory-service",
      "sub": "slow / failing",
      "icon": "📦",
      "w": 180,
      "x": 880,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Opens",
      "steps": [
        {
          "from": "client",
          "to": "order",
          "label": "GET stock",
          "note": "Normal traffic."
        },
        {
          "from": "order",
          "to": "cb",
          "label": "call through breaker",
          "note": "The breaker is CLOSED: calls pass."
        },
        {
          "from": "cb",
          "to": "inv",
          "label": "request",
          "note": "Inventory has a problem."
        },
        {
          "from": "inv",
          "to": "cb",
          "label": "timeout after 800 ms",
          "kind": "err",
          "note": "The time limiter stops the wait (no thread pile-up)."
        },
        {
          "at": "cb",
          "label": "failure rate 60% ≥ 50% → OPEN",
          "kind": "warn",
          "note": "After enough failures in the sliding window the circuit opens."
        },
        {
          "from": "order",
          "to": "cb",
          "label": "next call",
          "note": "Another request arrives."
        },
        {
          "from": "cb",
          "to": "fallback",
          "label": "fail fast (no call)",
          "kind": "ok",
          "note": "Inventory gets breathing room; users see a degraded but working page."
        }
      ]
    },
    {
      "name": "Recovers",
      "steps": [
        {
          "at": "cb",
          "label": "30 s → HALF_OPEN",
          "note": "After the wait, a few trial calls are allowed."
        },
        {
          "from": "cb",
          "to": "inv",
          "label": "3 trial calls",
          "note": "Is the dependency healthy again?"
        },
        {
          "from": "inv",
          "to": "cb",
          "label": "200 OK ×3",
          "kind": "ok",
          "note": "Yes."
        },
        {
          "at": "cb",
          "label": "→ CLOSED",
          "kind": "ok",
          "note": "Normal traffic resumes."
        }
      ]
    }
  ]
};
