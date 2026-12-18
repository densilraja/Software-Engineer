FLOWS["rate-limiting/sliding-window-log"] = {
  "title": "Sliding log: trim, count, add — exact rolling limit (3 per 10s)",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "icon": "📱",
      "x": 110,
      "y": 250
    },
    {
      "id": "lua",
      "label": "Lua script",
      "sub": "atomic",
      "icon": "📜",
      "x": 380,
      "y": 250
    },
    {
      "id": "zset",
      "label": "ZSET rl:log:K",
      "sub": "t=2s, 5s, 9s",
      "icon": "🗂️",
      "w": 170,
      "x": 680,
      "y": 120
    },
    {
      "id": "ok",
      "label": "200",
      "icon": "✅",
      "x": 680,
      "y": 400,
      "w": 110
    },
    {
      "id": "no",
      "label": "429",
      "icon": "⛔",
      "x": 880,
      "y": 400,
      "w": 110
    }
  ],
  "scenarios": [
    {
      "name": "At t=11s",
      "steps": [
        {
          "from": "client",
          "to": "lua",
          "label": "request at 11s",
          "note": "Request at 11s"
        },
        {
          "from": "lua",
          "to": "zset",
          "label": "ZREMRANGEBYSCORE < 1s",
          "note": "Remove timestamps older than the 10 s window (none here)."
        },
        {
          "from": "lua",
          "to": "zset",
          "label": "ZCARD → 3",
          "note": "Count requests in the rolling window."
        },
        {
          "from": "lua",
          "to": "no",
          "label": "3 ≥ 3 → reject",
          "kind": "err",
          "note": "Exact: no window-edge loophole."
        }
      ]
    },
    {
      "name": "At t=13s",
      "steps": [
        {
          "from": "client",
          "to": "lua",
          "label": "request at 13s",
          "note": "Request at 13s"
        },
        {
          "from": "lua",
          "to": "zset",
          "label": "trim < 3s → drop t=2s",
          "note": "The oldest timestamp leaves the window."
        },
        {
          "from": "lua",
          "to": "zset",
          "label": "ZCARD 2 → ZADD 13s",
          "note": "Room for one more; record it."
        },
        {
          "from": "lua",
          "to": "ok",
          "label": "allow",
          "kind": "ok",
          "note": "Memory cost: one entry per allowed request in the window."
        }
      ]
    }
  ]
};
