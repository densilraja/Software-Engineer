FLOWS["rate-limiting/commands"] = {
  "title": "Fire 50 parallel requests and verify 20 pass, 30 get 429",
  "nodes": [
    {
      "id": "load",
      "label": "hey / xargs -P 50",
      "sub": "load generator",
      "icon": "🚀",
      "w": 180,
      "x": 120,
      "y": 250
    },
    {
      "id": "api",
      "label": "API + limiter",
      "sub": "20/min per key",
      "icon": "🚦",
      "x": 450,
      "y": 250
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "rl:demo:* counters",
      "icon": "🟥",
      "x": 450,
      "y": 440
    },
    {
      "id": "ok",
      "label": "20 × 200",
      "icon": "✅",
      "x": 800,
      "y": 130,
      "w": 130
    },
    {
      "id": "no",
      "label": "30 × 429",
      "sub": "Retry-After",
      "icon": "⛔",
      "x": 800,
      "y": 370,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Test",
      "steps": [
        {
          "from": "load",
          "to": "api",
          "label": "50 concurrent requests",
          "note": "Seq 1 50 | xargs -P 50 -I{} curl …"
        },
        {
          "from": "api",
          "to": "redis",
          "label": "atomic INCR / Lua",
          "note": "Every instance shares the same counter."
        },
        {
          "from": "api",
          "to": "ok",
          "label": "first 20 allowed",
          "kind": "ok",
          "note": "First 20 allowed"
        },
        {
          "from": "api",
          "to": "no",
          "label": "rest limited",
          "kind": "err",
          "note": "Check headers with curl -si."
        },
        {
          "from": "load",
          "to": "redis",
          "label": "redis-cli GET / TTL rl:demo:…",
          "kind": "ok",
          "note": "Confirm the counter equals the requests seen in the window."
        }
      ]
    }
  ]
};
