FLOWS["rate-limiting"] = {
  "title": "Stopping a script from hammering restaurant search",
  "nodes": [
    {
      "id": "client",
      "label": "search client",
      "sub": "user or bot",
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
      "label": "search-service",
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
          "label": "GET /search?q=biryani",
          "note": "Ravi searches for biryani. Every request passes the limiter first.",
          "vars": {
            "User": "ravi",
            "Tokens_left": "20"
          }
        },
        {
          "from": "rules",
          "to": "gw",
          "label": "20 burst, 10 per second",
          "note": "The limit for logged in users."
        },
        {
          "from": "gw",
          "to": "redis",
          "label": "EVAL token_bucket.lua",
          "note": "One Lua script refills tokens based on time passed, takes one, and saves the result, all atomically."
        },
        {
          "from": "refill",
          "to": "redis",
          "label": "refill on read",
          "note": "No background timer needed."
        },
        {
          "from": "redis",
          "to": "gw",
          "label": "allowed, 17 left",
          "note": "Ravi is well within his budget.",
          "vars": {
            "Tokens_left": "17"
          }
        },
        {
          "from": "gw",
          "to": "svc",
          "label": "forward",
          "note": "search-service only sees traffic within limits."
        },
        {
          "from": "svc",
          "to": "client",
          "label": "200, X-RateLimit-Remaining 17",
          "note": "Results load, and the headers tell the app its budget.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Scraper burst",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "25 requests in 1 s",
          "note": "A competitor's script scrapes restaurant prices.",
          "vars": {
            "User": "scraper",
            "Tokens_left": "20"
          }
        },
        {
          "from": "gw",
          "to": "redis",
          "label": "EVAL x 25",
          "note": "The first 20 use up the bucket."
        },
        {
          "from": "redis",
          "to": "gw",
          "label": "tokens = 0",
          "note": "Empty.",
          "vars": {
            "Tokens_left": "0"
          }
        },
        {
          "from": "gw",
          "to": "reject",
          "label": "deny",
          "note": "The extra 5 are rejected straight away instead of queued.",
          "kind": "warn"
        },
        {
          "from": "reject",
          "to": "client",
          "label": "429, Retry-After: 1",
          "note": "Real clients back off with jitter."
        },
        {
          "from": "gw2",
          "to": "redis",
          "label": "same key on gateway 2",
          "note": "The second gateway instance shares the same Redis counter, so the scraper cannot get double the limit by hitting both.",
          "kind": "ok"
        }
      ]
    }
  ]
};
