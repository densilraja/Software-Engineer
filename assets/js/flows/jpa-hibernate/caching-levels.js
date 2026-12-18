FLOWS["jpa-hibernate/caching-levels"] = {
  "title": "1st-level per session, 2nd-level shared, query cache for result ids",
  "nodes": [
    {
      "id": "req",
      "label": "Request A",
      "sub": "tx 1",
      "icon": "👤",
      "x": 110,
      "y": 140
    },
    {
      "id": "req2",
      "label": "Request B",
      "sub": "tx 2",
      "icon": "👥",
      "x": 110,
      "y": 400
    },
    {
      "id": "l1",
      "label": "1st-level cache",
      "sub": "per session",
      "icon": "🗂️",
      "x": 380,
      "y": 140
    },
    {
      "id": "l1b",
      "label": "1st-level cache",
      "sub": "new session",
      "icon": "🗂️",
      "x": 380,
      "y": 400
    },
    {
      "id": "l2",
      "label": "2nd-level cache",
      "sub": "shared, Ehcache",
      "icon": "⚡",
      "x": 640,
      "y": 270
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "products",
      "icon": "🗄️",
      "x": 880,
      "y": 270,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Two requests",
      "steps": [
        {
          "from": "req",
          "to": "l1",
          "label": "find(Product 7)",
          "note": "Session 1 checks its own 1st-level cache. Empty."
        },
        {
          "from": "l1",
          "to": "l2",
          "label": "miss → 2nd level",
          "note": "If the entity is @Cacheable, Hibernate checks the shared 2nd-level cache next."
        },
        {
          "from": "l2",
          "to": "db",
          "label": "miss → SELECT",
          "note": "Still a miss, so the row is read from the database and put in both caches."
        },
        {
          "from": "req",
          "to": "l1",
          "label": "find(Product 7) again",
          "kind": "ok",
          "note": "Same session: answered from the 1st-level cache, no SQL."
        },
        {
          "from": "req2",
          "to": "l1b",
          "label": "find(Product 7)",
          "note": "A different request has its own empty 1st-level cache."
        },
        {
          "from": "l1b",
          "to": "l2",
          "label": "2nd-level hit",
          "kind": "ok",
          "note": "The shared cache answers, so the database is skipped."
        }
      ]
    },
    {
      "name": "Stale data risk",
      "steps": [
        {
          "at": "db",
          "label": "UPDATE by another app",
          "kind": "warn",
          "note": "Another service updates the table directly, bypassing Hibernate."
        },
        {
          "from": "l2",
          "to": "req2",
          "label": "old price",
          "kind": "err",
          "note": "The 2nd-level cache still holds the old value until it expires. Cache only data that rarely changes or that only this app writes."
        }
      ]
    }
  ]
};
