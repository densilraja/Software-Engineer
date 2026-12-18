FLOWS["rate-limiting/distributed"] = {
  "title": "Global limit across servers: shared Redis + atomic Lua",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "api key K",
      "icon": "📱",
      "x": 100,
      "y": 250
    },
    {
      "id": "lb",
      "label": "Load balancer",
      "icon": "⚖️",
      "x": 300,
      "y": 250
    },
    {
      "id": "s1",
      "label": "Server 1",
      "icon": "🖥️",
      "x": 520,
      "y": 110
    },
    {
      "id": "s2",
      "label": "Server 2",
      "icon": "🖥️",
      "x": 520,
      "y": 390
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "rl:K = 99 / 100",
      "icon": "🟥",
      "x": 800,
      "y": 250
    },
    {
      "id": "local",
      "label": "Local fallback",
      "sub": "in-memory bucket",
      "icon": "🧯",
      "w": 160,
      "x": 800,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Race (non-atomic)",
      "steps": [
        {
          "from": "lb",
          "to": "s1",
          "label": "request A",
          "note": "Request A"
        },
        {
          "from": "lb",
          "to": "s2",
          "label": "request B",
          "note": "Request B"
        },
        {
          "from": "s1",
          "to": "redis",
          "label": "GET → 99",
          "note": "Both servers read 99…"
        },
        {
          "from": "s2",
          "to": "redis",
          "label": "GET → 99",
          "note": "GET → 99"
        },
        {
          "at": "redis",
          "label": "both allow, SET 100 → 101 served",
          "kind": "err",
          "note": "Read-then-write from separate servers overshoots the limit."
        }
      ]
    },
    {
      "name": "Atomic Lua",
      "steps": [
        {
          "from": "s1",
          "to": "redis",
          "label": "EVALSHA limiter → 1 (now 100)",
          "kind": "ok",
          "note": "The script reads, decides and increments in one atomic step."
        },
        {
          "from": "s2",
          "to": "redis",
          "label": "EVALSHA limiter → 0",
          "kind": "warn",
          "note": "Second request sees 100 and is rejected."
        },
        {
          "from": "s2",
          "to": "client",
          "label": "429 Retry-After",
          "note": "429 Retry-After"
        },
        {
          "from": "s1",
          "to": "local",
          "label": "Redis down → fail open with local limit",
          "kind": "warn",
          "note": "A limiter outage shouldn't take the API down."
        }
      ]
    }
  ]
};
