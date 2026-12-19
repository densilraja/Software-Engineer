FLOWS["zepto-platform/rate-limiting"] = {
  "title": "Six login attempts in one minute",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "203.0.113.9",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "filter",
      "label": "RateLimitFilter",
      "sub": "rule login 5/min",
      "icon": "🚦",
      "x": 360,
      "y": 260,
      "w": 170
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "zepto:ratelimit:login:ip",
      "icon": "⚡",
      "x": 680,
      "y": 120,
      "w": 200
    },
    {
      "id": "local",
      "label": "Bucket4j",
      "sub": "fallback",
      "icon": "🪣",
      "x": 680,
      "y": 420
    },
    {
      "id": "auth",
      "label": "AuthController",
      "sub": "login",
      "icon": "🔑",
      "x": 360,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Under the limit",
      "steps": [
        {
          "from": "client",
          "to": "filter",
          "label": "POST /auth/login #1",
          "note": "The path and method match the login rule."
        },
        {
          "from": "filter",
          "to": "redis",
          "label": "EVAL script: INCR -> 1",
          "note": "First hit in this window, so the key gets a 60 second expiry in the same atomic script.",
          "code": "local current = redis.call('INCR', KEYS[1])\nif current == 1 then\n  redis.call('PEXPIRE', KEYS[1], ARGV[1])\nend\nlocal ttl = redis.call('PTTL', KEYS[1])\nreturn {current, ttl}",
          "lang": "lua"
        },
        {
          "from": "filter",
          "to": "auth",
          "label": "allowed, remaining 4",
          "note": "X-RateLimit-Remaining: 4 is added and the request continues.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Over the limit",
      "steps": [
        {
          "from": "client",
          "to": "filter",
          "label": "POST /auth/login #6",
          "note": "The sixth attempt inside the same minute."
        },
        {
          "from": "filter",
          "to": "redis",
          "label": "INCR -> 6",
          "note": "6 > capacity 5. The script also returns the time left, say 41 seconds.",
          "kind": "warn"
        },
        {
          "from": "filter",
          "to": "client",
          "label": "429 Retry-After: 41",
          "note": "The request never reaches the login code or BCrypt.",
          "kind": "err"
        }
      ]
    },
    {
      "name": "Redis unavailable",
      "steps": [
        {
          "from": "filter",
          "to": "redis",
          "label": "timeout",
          "note": "Redis does not answer.",
          "kind": "err"
        },
        {
          "from": "filter",
          "to": "local",
          "label": "Bucket4j tryConsume",
          "note": "The filter falls back to an in-memory token bucket for this key. Limits still apply, per instance.",
          "kind": "ok"
        }
      ]
    }
  ]
};
