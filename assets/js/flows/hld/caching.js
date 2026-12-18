FLOWS["hld/caching"] = {
  "title": "Cache-aside: miss, hit, invalidation and a stampede",
  "nodes": [
    {
      "id": "app",
      "label": "Product service",
      "sub": "cache-aside",
      "icon": "🖥️",
      "w": 170,
      "x": 130,
      "y": 250
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "TTL 10 min",
      "icon": "⚡",
      "x": 500,
      "y": 100
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "source of truth",
      "icon": "🗄️",
      "w": 160,
      "x": 500,
      "y": 400
    },
    {
      "id": "crowd",
      "label": "5,000 requests",
      "sub": "same hot key",
      "icon": "👥",
      "w": 170,
      "x": 850,
      "y": 100
    },
    {
      "id": "lock",
      "label": "Single-flight lock",
      "sub": "one rebuild",
      "icon": "🔒",
      "w": 180,
      "x": 850,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Write",
      "steps": [
        {
          "from": "app",
          "to": "db",
          "label": "UPDATE price",
          "note": "Write the database first."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "DEL product:42",
          "kind": "ok",
          "note": "Invalidate; the next read reloads fresh data."
        }
      ]
    },
    {
      "name": "Stampede",
      "steps": [
        {
          "at": "redis",
          "label": "hot key expires",
          "kind": "warn",
          "note": "A very popular product's entry times out."
        },
        {
          "from": "crowd",
          "to": "redis",
          "label": "5,000 misses at once",
          "kind": "err",
          "note": "Without protection all of them would query the database."
        },
        {
          "from": "crowd",
          "to": "lock",
          "label": "only 1 acquires lock",
          "note": "Single-flight: one request rebuilds, others wait briefly or get stale data."
        },
        {
          "from": "lock",
          "to": "db",
          "label": "1 query",
          "kind": "ok",
          "note": "The database sees one query instead of 5,000."
        },
        {
          "from": "lock",
          "to": "redis",
          "label": "SET with jittered TTL",
          "kind": "ok",
          "note": "Jitter avoids synchronized expiries."
        }
      ]
    },
    {
      "name": "Miss → hit",
      "steps": [
        {
          "from": "app",
          "to": "redis",
          "label": "GET product:42",
          "note": "Always try the cache first."
        },
        {
          "from": "redis",
          "to": "app",
          "label": "nil (miss)",
          "kind": "warn",
          "note": "Not cached yet."
        },
        {
          "from": "app",
          "to": "db",
          "label": "SELECT … id=42",
          "note": "Load from the source of truth (20 ms)."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "SET product:42 EX 600",
          "note": "Populate with a TTL."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "GET product:42",
          "note": "The next request…"
        },
        {
          "from": "redis",
          "to": "app",
          "label": "hit (0.3 ms)",
          "kind": "ok",
          "note": "…is served from memory."
        }
      ]
    }
  ]
};
