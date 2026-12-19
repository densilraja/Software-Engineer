FLOWS["spring-cloud/retry-ratelimiter-bulkhead"] = {
  "title": "Getting a delivery fee quote from a flaky partner API",
  "nodes": [
    {
      "id": "caller",
      "label": "Checkout API",
      "sub": "200 req/s",
      "icon": "🛒",
      "x": 110,
      "y": 260,
      "w": 140
    },
    {
      "id": "bulk",
      "label": "Bulkhead",
      "sub": "max 20 concurrent",
      "icon": "🚧",
      "x": 320,
      "y": 260
    },
    {
      "id": "rl",
      "label": "Rate limiter",
      "sub": "50 calls/s",
      "icon": "⏱️",
      "x": 520,
      "y": 120
    },
    {
      "id": "retry",
      "label": "Retry",
      "sub": "3 tries, backoff",
      "icon": "🔁",
      "x": 520,
      "y": 400
    },
    {
      "id": "ship",
      "label": "delivery partner API",
      "sub": "50 calls/s max",
      "icon": "🚚",
      "x": 800,
      "y": 260,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Flaky dependency",
      "steps": [
        {
          "from": "caller",
          "to": "bulk",
          "label": "quote()",
          "note": "At most 20 calls to the partner at once, so a slow partner cannot use up all our threads.",
          "vars": {
            "In_flight": "1",
            "Attempt": "0"
          }
        },
        {
          "from": "bulk",
          "to": "rl",
          "label": "permit?",
          "note": "Stay under the partner's 50 calls per second contract."
        },
        {
          "from": "rl",
          "to": "retry",
          "label": "call",
          "note": "Retry wraps the real call."
        },
        {
          "from": "retry",
          "to": "ship",
          "label": "attempt 1",
          "note": "503 Service Unavailable.",
          "kind": "warn",
          "vars": {
            "Attempt": "1"
          }
        },
        {
          "from": "retry",
          "to": "ship",
          "label": "attempt 2 after 200 ms",
          "note": "Wait with backoff and jitter, then try again.",
          "vars": {
            "Attempt": "2"
          }
        },
        {
          "from": "retry",
          "to": "ship",
          "label": "attempt 3 after 400 ms",
          "note": "Works. Delivery fee ₹35 shows on Ravi's checkout. Only retry safe, idempotent calls.",
          "kind": "ok",
          "vars": {
            "Attempt": "3",
            "Fee": "₹35"
          }
        }
      ]
    },
    {
      "name": "Overload",
      "steps": [
        {
          "from": "caller",
          "to": "bulk",
          "label": "21st call at once",
          "note": "Bulkhead full, so a fallback shows a flat ₹40 fee.",
          "kind": "warn",
          "vars": {
            "In_flight": "20"
          }
        },
        {
          "from": "rl",
          "to": "caller",
          "label": "RequestNotPermitted",
          "note": "Over the rate limit, calls fail fast instead of getting us blocked by the partner.",
          "kind": "warn"
        }
      ]
    }
  ]
};
