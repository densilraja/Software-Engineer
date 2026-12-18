FLOWS["redis/eviction"] = {
  "title": "TTL expiry vs maxmemory eviction",
  "nodes": [
    {
      "id": "app",
      "label": "App",
      "sub": "SET with TTL",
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
      "name": "Expiry",
      "steps": [
        {
          "from": "app",
          "to": "redis",
          "label": "SET session:abc … EX 1800",
          "note": "A key with a TTL."
        },
        {
          "from": "app",
          "to": "lazy",
          "label": "GET after 30 min",
          "note": "On access Redis checks the TTL…"
        },
        {
          "from": "lazy",
          "to": "app",
          "label": "expired → nil (deleted)",
          "kind": "ok",
          "note": "…deletes it and returns nil."
        },
        {
          "from": "active",
          "to": "redis",
          "label": "delete expired keys nobody reads",
          "kind": "ok",
          "note": "A background cycle samples keys with TTLs so memory is reclaimed even without access."
        }
      ]
    },
    {
      "name": "Memory full",
      "steps": [
        {
          "from": "app",
          "to": "redis",
          "label": "SET new key",
          "note": "Used_memory reaches maxmemory."
        },
        {
          "from": "redis",
          "to": "policy",
          "label": "need space",
          "kind": "warn",
          "note": "The eviction policy runs before the write."
        },
        {
          "from": "policy",
          "to": "redis",
          "label": "evict least-frequently-used",
          "kind": "ok",
          "note": "Approximate LFU: sample a few keys and evict the coldest."
        },
        {
          "from": "redis",
          "to": "err",
          "label": "if policy = noeviction",
          "kind": "err",
          "note": "Writes fail instead — right for queues/data you must not lose."
        }
      ]
    }
  ]
};
