FLOWS["rate-limiting/sliding-window-log"] = {
  "title": "Exactly 3 password reset emails per 10 seconds",
  "nodes": [
    {
      "id": "client",
      "label": "reset requests",
      "icon": "📱",
      "x": 110,
      "y": 250,
      "sub": "ravi@example.com"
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
      "name": "At t = 11 s",
      "steps": [
        {
          "from": "client",
          "to": "lua",
          "label": "request at 11 s",
          "note": "Earlier requests were at 2, 5 and 9 seconds.",
          "vars": {
            "Window": "1..11 s",
            "In_log": "3"
          }
        },
        {
          "from": "lua",
          "to": "zset",
          "label": "remove older than 1 s",
          "note": "Nothing to remove yet."
        },
        {
          "from": "lua",
          "to": "zset",
          "label": "ZCARD = 3",
          "note": "Three in the last 10 seconds."
        },
        {
          "from": "lua",
          "to": "no",
          "label": "3 >= 3, reject",
          "note": "Exact: no edge of window trick works.",
          "kind": "warn"
        }
      ]
    },
    {
      "name": "At t = 13 s",
      "steps": [
        {
          "from": "client",
          "to": "lua",
          "label": "request at 13 s",
          "note": "Try again.",
          "vars": {
            "Window": "3..13 s"
          }
        },
        {
          "from": "lua",
          "to": "zset",
          "label": "drop the 2 s entry",
          "note": "It left the window.",
          "vars": {
            "In_log": "2"
          }
        },
        {
          "from": "lua",
          "to": "zset",
          "label": "ZCARD 2, ZADD 13 s",
          "note": "Room for one more.",
          "vars": {
            "In_log": "3"
          }
        },
        {
          "from": "lua",
          "to": "ok",
          "label": "allow",
          "note": "Email sent. Cost: one entry per allowed request.",
          "kind": "ok"
        }
      ]
    }
  ]
};
