FLOWS["rate-limiting/distributed"] = {
  "title": "Limiting OTP requests across 2 servers",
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
      "label": "otp server 1",
      "icon": "🖥️",
      "x": 520,
      "y": 110
    },
    {
      "id": "s2",
      "label": "otp server 2",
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
      "name": "Race (not atomic)",
      "steps": [
        {
          "from": "lb",
          "to": "s1",
          "label": "Ravi's request A",
          "note": "The limit is 100 OTPs per hour per phone (a test value).",
          "vars": {
            "Count": "99",
            "Limit": "100"
          }
        },
        {
          "from": "lb",
          "to": "s2",
          "label": "request B at the same moment",
          "note": "The load balancer sends the next one to the other server."
        },
        {
          "from": "s1",
          "to": "redis",
          "label": "GET, 99",
          "note": "Both servers read 99..."
        },
        {
          "from": "s2",
          "to": "redis",
          "label": "GET, 99",
          "note": "...at the same time."
        },
        {
          "at": "redis",
          "label": "both allow, count 101",
          "note": "Read then write from two servers goes over the limit.",
          "kind": "err",
          "vars": {
            "Count": "101"
          }
        }
      ]
    },
    {
      "name": "Atomic Lua",
      "steps": [
        {
          "from": "s1",
          "to": "redis",
          "label": "EVALSHA limiter, 1",
          "note": "The script reads, checks and increments in one step.",
          "vars": {
            "Count": "100"
          }
        },
        {
          "from": "s2",
          "to": "redis",
          "label": "EVALSHA limiter, 0",
          "note": "The second request sees 100 and is rejected."
        },
        {
          "from": "s2",
          "to": "client",
          "label": "429 Retry-After",
          "note": "Ravi waits.",
          "kind": "ok"
        },
        {
          "from": "s1",
          "to": "local",
          "label": "Redis down: local limit",
          "note": "If Redis is down, each server uses its own in memory limit (fail open) so login does not break.",
          "kind": "warn"
        }
      ]
    }
  ]
};
