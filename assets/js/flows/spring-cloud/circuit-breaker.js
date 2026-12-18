FLOWS["spring-cloud/circuit-breaker"] = {
  "title": "Closed → open → half-open",
  "nodes": [
    {
      "id": "order",
      "label": "order-service",
      "sub": "@CircuitBreaker",
      "icon": "🧾",
      "x": 120,
      "y": 260,
      "w": 160
    },
    {
      "id": "cb",
      "label": "Circuit breaker",
      "sub": "sliding window 10",
      "icon": "🔌",
      "x": 400,
      "y": 260,
      "w": 160
    },
    {
      "id": "pay",
      "label": "payment-service",
      "sub": "slow / failing",
      "icon": "💳",
      "x": 700,
      "y": 140,
      "w": 160
    },
    {
      "id": "fallback",
      "label": "Fallback",
      "sub": "status PENDING",
      "icon": "🪂",
      "x": 700,
      "y": 400
    },
    {
      "id": "metrics",
      "label": "Actuator",
      "sub": "state metrics",
      "icon": "📊",
      "x": 400,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Closed",
      "steps": [
        {
          "from": "order",
          "to": "cb",
          "label": "charge()",
          "note": "Every call passes through the breaker, which records success or failure."
        },
        {
          "from": "cb",
          "to": "pay",
          "label": "call",
          "kind": "ok",
          "note": "CLOSED: calls go through normally."
        },
        {
          "from": "pay",
          "to": "cb",
          "label": "5 of 10 failed",
          "kind": "err",
          "note": "Failures in the last 10 calls reach the 50% threshold."
        }
      ]
    },
    {
      "name": "Open",
      "steps": [
        {
          "at": "cb",
          "label": "OPEN for 30s",
          "kind": "err",
          "note": "The breaker opens. No calls reach payment-service now, giving it time to recover."
        },
        {
          "from": "cb",
          "to": "fallback",
          "label": "fail fast",
          "kind": "warn",
          "note": "Callers get the fallback immediately instead of waiting for timeouts and piling up threads."
        },
        {
          "from": "cb",
          "to": "metrics",
          "label": "state=OPEN",
          "note": "The state change is visible in metrics and logs, so you can alert on it."
        }
      ]
    },
    {
      "name": "Half-open",
      "steps": [
        {
          "at": "cb",
          "label": "HALF_OPEN",
          "note": "After the wait, a few trial calls are let through."
        },
        {
          "from": "cb",
          "to": "pay",
          "label": "3 trial calls",
          "kind": "ok",
          "note": "If they succeed the breaker closes again; if they fail it goes back to OPEN."
        }
      ]
    }
  ]
};
