FLOWS["spring-cloud/retry-ratelimiter-bulkhead"] = {
  "title": "Retry, time limit, rate limit and bulkhead around one call",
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
      "label": "shipping-service",
      "sub": "flaky API",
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
          "note": "The bulkhead allows at most 20 concurrent calls to shipping, so it can't eat every thread."
        },
        {
          "from": "bulk",
          "to": "rl",
          "label": "permit?",
          "kind": "ok",
          "note": "The rate limiter keeps us under the partner's 50 calls per second."
        },
        {
          "from": "rl",
          "to": "retry",
          "label": "call",
          "note": "Retry wraps the actual call."
        },
        {
          "from": "retry",
          "to": "ship",
          "label": "attempt 1",
          "kind": "err",
          "note": "A 503 comes back."
        },
        {
          "from": "retry",
          "to": "ship",
          "label": "attempt 2 after 200ms",
          "kind": "err",
          "note": "Wait with exponential backoff and jitter, then try again."
        },
        {
          "from": "retry",
          "to": "ship",
          "label": "attempt 3 after 400ms",
          "kind": "ok",
          "note": "The third try works. Only retry idempotent calls and transient errors."
        }
      ]
    },
    {
      "name": "Overload",
      "steps": [
        {
          "from": "caller",
          "to": "bulk",
          "label": "21st concurrent call",
          "kind": "err",
          "note": "The bulkhead is full: BulkheadFullException, handled by a fallback."
        },
        {
          "from": "rl",
          "to": "caller",
          "label": "RequestNotPermitted",
          "kind": "warn",
          "note": "Above the rate limit, calls fail fast instead of breaking the partner's limit."
        }
      ]
    }
  ]
};
