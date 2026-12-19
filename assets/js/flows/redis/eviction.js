FLOWS["redis/eviction"] = {
  "title": "Login sessions expire, and Redis fills up on a sale day",
  "nodes": [
    {
      "id": "app",
      "label": "food app",
      "sub": "sessions + cache",
      "icon": "☕",
      "x": 110,
      "y": 250
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "maxmemory 4gb",
      "icon": "🟥",
      "x": 380,
      "y": 250
    },
    {
      "id": "lazy",
      "label": "Lazy expiry",
      "sub": "on access",
      "icon": "⏰",
      "x": 680,
      "y": 80
    },
    {
      "id": "active",
      "label": "Active cycle",
      "sub": "sample keys 10×/s",
      "icon": "🔁",
      "w": 170,
      "x": 680,
      "y": 220
    },
    {
      "id": "policy",
      "label": "allkeys-lfu",
      "sub": "sample 5, evict coldest",
      "icon": "🧹",
      "w": 190,
      "x": 680,
      "y": 380
    },
    {
      "id": "err",
      "label": "OOM error",
      "sub": "noeviction",
      "icon": "⛔",
      "x": 900,
      "y": 450,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "TTL expiry",
      "steps": [
        {
          "from": "app",
          "to": "redis",
          "label": "SET session:ravi ... EX 1800",
          "note": "Ravi's login session lives 30 minutes after his last request.",
          "vars": {
            "session_ravi": "alive",
            "Memory": "62%"
          }
        },
        {
          "from": "app",
          "to": "lazy",
          "label": "GET after 31 minutes",
          "note": "Ravi comes back after dinner. Redis checks the TTL on read."
        },
        {
          "from": "lazy",
          "to": "app",
          "label": "expired, nil",
          "note": "The key is deleted and Ravi is asked to log in again.",
          "vars": {
            "session_ravi": "expired"
          }
        },
        {
          "from": "active",
          "to": "redis",
          "label": "clean keys nobody reads",
          "note": "A background job removes other expired sessions so memory is freed.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Memory full on sale day",
      "steps": [
        {
          "from": "app",
          "to": "redis",
          "label": "SET menu:2041",
          "note": "Sale traffic fills memory to the maxmemory limit.",
          "vars": {
            "Memory": "100%"
          }
        },
        {
          "from": "redis",
          "to": "policy",
          "label": "need space",
          "note": "The eviction policy runs before the write."
        },
        {
          "from": "policy",
          "to": "redis",
          "label": "evict rarely used keys",
          "note": "With allkeys-lfu, menus of restaurants nobody opens are dropped first. Popular menus stay.",
          "kind": "ok",
          "vars": {
            "Memory": "97%"
          }
        },
        {
          "from": "redis",
          "to": "err",
          "label": "if policy = noeviction",
          "note": "With noeviction the write fails instead. Right for a queue you cannot lose, wrong for a cache.",
          "kind": "warn"
        }
      ]
    }
  ]
};
