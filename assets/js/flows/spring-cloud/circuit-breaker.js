FLOWS["spring-cloud/circuit-breaker"] = {
  "title": "payment-service is failing: open the breaker, protect checkout",
  "nodes": [
    {
      "id": "order",
      "label": "checkout",
      "sub": "order-service",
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
          "label": "charge(₹598)",
          "note": "Every payment call passes through the breaker, which counts results.",
          "vars": {
            "State": "CLOSED",
            "Failures": "0/10"
          }
        },
        {
          "from": "cb",
          "to": "pay",
          "label": "call",
          "note": "Calls go through normally."
        },
        {
          "from": "pay",
          "to": "cb",
          "label": "5 of last 10 failed",
          "note": "The bank gateway is having trouble. 50 percent failures hits the threshold.",
          "kind": "warn",
          "vars": {
            "Failures": "5/10"
          }
        }
      ]
    },
    {
      "name": "Open",
      "steps": [
        {
          "at": "cb",
          "label": "OPEN for 30 s",
          "note": "No calls reach payment-service now, giving it time to recover.",
          "kind": "err",
          "vars": {
            "State": "OPEN"
          }
        },
        {
          "from": "cb",
          "to": "fallback",
          "label": "fail fast",
          "note": "Ravi instantly sees \"Card payments are slow, try UPI or cash\" instead of a spinner for 30 seconds."
        },
        {
          "from": "cb",
          "to": "metrics",
          "label": "state=OPEN",
          "note": "The change shows in metrics, so on call gets an alert."
        }
      ]
    },
    {
      "name": "Half open",
      "steps": [
        {
          "at": "cb",
          "label": "HALF_OPEN",
          "note": "After 30 seconds, 3 trial calls are allowed.",
          "vars": {
            "State": "HALF_OPEN"
          }
        },
        {
          "from": "cb",
          "to": "pay",
          "label": "3 trial calls",
          "note": "They succeed, so the breaker closes and card payments are back.",
          "kind": "ok",
          "vars": {
            "State": "CLOSED"
          }
        }
      ]
    }
  ]
};
