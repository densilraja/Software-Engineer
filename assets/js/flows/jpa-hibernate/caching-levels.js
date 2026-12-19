FLOWS["jpa-hibernate/caching-levels"] = {
  "title": "Two customers open Chicken Biryani: 1st-level, 2nd-level and stale price",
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
          "label": "find(Dish 7: Chicken Biryani)",
          "note": "Session 1 checks its own 1st-level cache. Empty.",
          "vars": {
            "Who": "Ravi",
            "Dish": "Chicken Biryani"
          }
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
          "note": "Still a miss, so the row is read from the database and put in both caches.",
          "vars": {
            "SQL": "1 SELECT",
            "Price": "₹299"
          }
        },
        {
          "from": "req",
          "to": "l1",
          "label": "find(Product 7) again",
          "kind": "ok",
          "note": "Same session: answered from the 1st-level cache, no SQL.",
          "vars": {
            "SQL": "no new query"
          }
        },
        {
          "from": "req2",
          "to": "l1b",
          "label": "find(Product 7)",
          "note": "A different request has its own empty 1st-level cache.",
          "vars": {
            "Who": "Priya"
          }
        },
        {
          "from": "l1b",
          "to": "l2",
          "label": "2nd-level hit",
          "kind": "ok",
          "note": "The shared cache answers, so the database is skipped.",
          "vars": {
            "SQL": "none (shared cache)"
          }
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
          "note": "Another service updates the table directly, bypassing Hibernate.",
          "vars": {
            "Real_price": "₹279 (offer set by admin tool)"
          }
        },
        {
          "from": "l2",
          "to": "req2",
          "label": "old price",
          "kind": "err",
          "note": "The 2nd-level cache still holds the old value until it expires. Cache only data that rarely changes or that only this app writes.",
          "vars": {
            "Priya_sees": "₹299 (old)"
          }
        }
      ]
    }
  ]
};
