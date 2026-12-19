FLOWS["rate-limiting/token-bucket"] = {
  "title": "Ravi's app refreshing order status: 5 burst, 1 per second",
  "nodes": [
    {
      "id": "client",
      "label": "Ravi's app",
      "sub": "refresh",
      "icon": "📱",
      "x": 110,
      "y": 250
    },
    {
      "id": "limiter",
      "label": "Limiter",
      "sub": "lazy refill",
      "icon": "🚦",
      "x": 380,
      "y": 250
    },
    {
      "id": "bucket",
      "label": "Bucket",
      "sub": "tokens: 5 / 5",
      "icon": "🪣",
      "x": 380,
      "y": 430
    },
    {
      "id": "refill",
      "label": "Refill",
      "sub": "+1 per second",
      "icon": "⏱️",
      "x": 380,
      "y": 80
    },
    {
      "id": "api",
      "label": "order status API",
      "sub": "handles request",
      "icon": "⚙️",
      "x": 760,
      "y": 150
    },
    {
      "id": "rej",
      "label": "429",
      "sub": "Retry-After: 1",
      "icon": "⛔",
      "x": 760,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Burst",
      "steps": [
        {
          "from": "client",
          "to": "limiter",
          "label": "5 refreshes at once",
          "note": "Ravi taps refresh 5 times while waiting for his food.",
          "vars": {
            "Tokens": "5"
          }
        },
        {
          "from": "limiter",
          "to": "bucket",
          "label": "take 5 tokens",
          "note": "Each request uses one.",
          "vars": {
            "Tokens": "0"
          }
        },
        {
          "from": "limiter",
          "to": "api",
          "label": "all 5 allowed",
          "note": "Short bursts are fine."
        },
        {
          "from": "client",
          "to": "limiter",
          "label": "6th tap",
          "note": "One more."
        },
        {
          "from": "limiter",
          "to": "rej",
          "label": "no tokens, 429",
          "note": "Empty bucket. The app shows the last known status.",
          "kind": "warn"
        }
      ]
    },
    {
      "name": "Refill",
      "steps": [
        {
          "at": "refill",
          "label": "2 seconds pass",
          "note": "Nothing runs in the background. Refill is calculated on the next request.",
          "code": "tokens = min(cap, tokens + elapsed * rate)"
        },
        {
          "from": "refill",
          "to": "bucket",
          "label": "+2 tokens",
          "note": "2 seconds at 1 per second.",
          "vars": {
            "Tokens": "2"
          }
        },
        {
          "from": "client",
          "to": "limiter",
          "label": "refresh",
          "note": "Ravi taps again."
        },
        {
          "from": "limiter",
          "to": "api",
          "label": "allowed, 1 left",
          "note": "Over time he can refresh once a second, which is plenty.",
          "kind": "ok",
          "vars": {
            "Tokens": "1"
          }
        }
      ]
    }
  ]
};
