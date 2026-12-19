FLOWS["rate-limiting/commands"] = {
  "title": "Test: 50 parallel OTP requests, only 20 should pass",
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
      "label": "OTP API + limiter",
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
          "label": "50 parallel requests",
          "note": "Simulate a bot asking for OTPs.",
          "vars": {
            "Sent": "50",
            "OK": "0",
            "Blocked": "0"
          }
        },
        {
          "from": "api",
          "to": "redis",
          "label": "atomic INCR / Lua",
          "note": "Every instance uses the same counter."
        },
        {
          "from": "api",
          "to": "ok",
          "label": "first 20 allowed",
          "note": "20 OTPs sent.",
          "vars": {
            "OK": "20"
          }
        },
        {
          "from": "api",
          "to": "no",
          "label": "rest limited",
          "note": "30 got 429. Check the headers with curl -si.",
          "kind": "ok",
          "vars": {
            "Blocked": "30"
          }
        },
        {
          "from": "load",
          "to": "redis",
          "label": "redis-cli GET / TTL",
          "note": "The counter shows 50 and expires at the end of the window."
        }
      ]
    }
  ]
};
