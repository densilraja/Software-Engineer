FLOWS["rate-limiting/token-bucket"] = {
  "title": "Token bucket: capacity 5, refill 1 token/second",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "burst of requests",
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
      "label": "API",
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
          "label": "5 requests at once",
          "note": "Bucket starts full (5 tokens)."
        },
        {
          "from": "limiter",
          "to": "bucket",
          "label": "take 5 tokens → 0",
          "note": "Each request spends one token."
        },
        {
          "from": "limiter",
          "to": "api",
          "label": "all 5 allowed",
          "kind": "ok",
          "note": "Bursts up to the capacity are allowed."
        },
        {
          "from": "client",
          "to": "limiter",
          "label": "6th request",
          "note": "6th request"
        },
        {
          "from": "limiter",
          "to": "rej",
          "label": "no tokens → 429",
          "kind": "err",
          "note": "Empty bucket: reject and say when a token will be available."
        }
      ]
    },
    {
      "name": "Refill",
      "steps": [
        {
          "at": "refill",
          "label": "2 seconds pass",
          "note": "No timer runs; refill is computed on the next request.",
          "code": "tokens = min(cap, tokens + elapsed * rate)"
        },
        {
          "from": "refill",
          "to": "bucket",
          "label": "+2 tokens",
          "note": "+2 tokens"
        },
        {
          "from": "client",
          "to": "limiter",
          "label": "request",
          "note": "Request"
        },
        {
          "from": "limiter",
          "to": "api",
          "label": "allowed (1 token left)",
          "kind": "ok",
          "note": "Sustained throughput is capped at the refill rate."
        }
      ]
    }
  ]
};
