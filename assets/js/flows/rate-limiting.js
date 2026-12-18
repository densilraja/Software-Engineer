FLOWS["rate-limiting"] = {
  "title": "Distributed token bucket rate limiter at the API gateway",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "API key abc",
      "icon": "💻",
      "x": 100,
      "y": 260,
      "w": 140
    },
    {
      "id": "gw",
      "label": "API Gateway",
      "sub": "rate-limit filter",
      "icon": "🚪",
      "x": 360,
      "y": 260,
      "w": 160
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "bucket:abc",
      "icon": "🪣",
      "x": 360,
      "y": 80
    },
    {
      "id": "rules",
      "label": "Rules",
      "sub": "10 req/s · burst 20",
      "icon": "📏",
      "x": 620,
      "y": 80,
      "w": 160
    },
    {
      "id": "svc",
      "label": "Backend service",
      "sub": "protected",
      "icon": "🖥️",
      "x": 640,
      "y": 260,
      "w": 160
    },
    {
      "id": "refill",
      "label": "Refill",
      "sub": "10 tokens / sec",
      "icon": "⏱️",
      "x": 120,
      "y": 80,
      "w": 140
    },
    {
      "id": "reject",
      "label": "429 handler",
      "sub": "Retry-After",
      "icon": "⛔",
      "kind": "bad",
      "x": 360,
      "y": 440
    },
    {
      "id": "gw2",
      "label": "Gateway #2",
      "sub": "same Redis",
      "icon": "🚪",
      "x": 880,
      "y": 160,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Allowed request",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "GET /search",
          "note": "Every request passes the limiter first."
        },
        {
          "from": "rules",
          "to": "gw",
          "label": "capacity 20, rate 10/s",
          "note": "Limits are config, often per plan (free vs paid)."
        },
        {
          "from": "gw",
          "to": "redis",
          "label": "EVAL token_bucket.lua",
          "note": "One Lua script reads tokens and last_refill, adds (now - last) × rate tokens (capped at capacity), and takes one if available."
        },
        {
          "from": "refill",
          "to": "redis",
          "label": "lazy refill",
          "note": "No background timer is needed."
        },
        {
          "from": "redis",
          "to": "gw",
          "label": "allowed, 17 left",
          "kind": "ok",
          "note": "Script returns allowed=1 and the remaining tokens."
        },
        {
          "from": "gw",
          "to": "svc",
          "label": "forward",
          "note": "The backend only ever sees traffic within limits."
        },
        {
          "from": "svc",
          "to": "client",
          "label": "200 · X-RateLimit-Remaining: 17",
          "kind": "ok",
          "note": "Tell clients their budget in headers."
        }
      ]
    },
    {
      "name": "Burst → 429",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "25 requests in 1s",
          "kind": "warn",
          "note": "A client sends a burst."
        },
        {
          "from": "gw",
          "to": "redis",
          "label": "EVAL × 25",
          "note": "The bucket holds at most 20 tokens, so a burst of 20 is allowed."
        },
        {
          "from": "redis",
          "to": "gw",
          "label": "tokens = 0",
          "kind": "err",
          "note": "The bucket is empty."
        },
        {
          "from": "gw",
          "to": "reject",
          "label": "deny",
          "kind": "err",
          "note": "Reject instead of queueing so the backend stays healthy."
        },
        {
          "from": "reject",
          "to": "client",
          "label": "429 Too Many Requests · Retry-After: 1",
          "kind": "err",
          "note": "Clients should back off exponentially with jitter."
        },
        {
          "from": "gw2",
          "to": "redis",
          "label": "same key abc",
          "note": "A second gateway instance shares the Redis counter, so the limit is global, not per instance."
        }
      ]
    }
  ]
};
