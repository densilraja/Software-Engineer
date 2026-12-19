FLOWS["hld/caching"] = {
  "title": "Product page cache: miss, hit, price change, and a stampede",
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
          "label": "UPDATE price ₹1,999",
          "note": "A phone's price drops for a sale.",
          "vars": {
            "DB_price": "₹1,999",
            "Cached_price": "₹2,499"
          }
        },
        {
          "from": "app",
          "to": "redis",
          "label": "DEL product:42",
          "note": "Delete the cached copy; the next read loads the new price.",
          "kind": "ok",
          "vars": {
            "Cached_price": "(none)"
          }
        }
      ]
    },
    {
      "name": "Stampede",
      "steps": [
        {
          "at": "redis",
          "label": "hot key expires at 12:00",
          "note": "The sale starts at noon and the cache entry expires at the same moment.",
          "kind": "warn",
          "vars": {
            "DB_queries": "0"
          }
        },
        {
          "from": "crowd",
          "to": "redis",
          "label": "5,000 misses at once",
          "note": "Without protection all of them query the database."
        },
        {
          "from": "crowd",
          "to": "lock",
          "label": "only 1 gets the lock",
          "note": "One request rebuilds, the others wait 50 ms or get the old copy."
        },
        {
          "from": "lock",
          "to": "db",
          "label": "1 query",
          "note": "The database sees 1 query, not 5,000.",
          "kind": "ok",
          "vars": {
            "DB_queries": "1"
          }
        },
        {
          "from": "lock",
          "to": "redis",
          "label": "SET with random TTL",
          "note": "600 s plus a random 0 to 60 s, so popular keys do not all expire together."
        }
      ]
    },
    {
      "name": "Miss then hit",
      "steps": [
        {
          "from": "app",
          "to": "redis",
          "label": "GET product:42",
          "note": "A shopper opens the phone page.",
          "vars": {
            "Response": "-"
          }
        },
        {
          "from": "redis",
          "to": "app",
          "label": "nil (miss)",
          "note": "Not cached yet."
        },
        {
          "from": "app",
          "to": "db",
          "label": "SELECT id=42",
          "note": "20 ms from the database."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "SET product:42 EX 600",
          "note": "Cache it."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "GET product:42",
          "note": "The next shopper..."
        },
        {
          "from": "redis",
          "to": "app",
          "label": "hit, 0.3 ms",
          "note": "...gets it from memory.",
          "kind": "ok",
          "vars": {
            "Response": "0.3 ms"
          }
        }
      ]
    }
  ]
};
