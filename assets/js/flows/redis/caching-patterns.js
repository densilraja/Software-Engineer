FLOWS["redis/caching-patterns"] = {
  "title": "Menu price change, and the 8 PM cache stampede",
  "nodes": [
    {
      "id": "client",
      "label": "Ravi's app",
      "icon": "📱",
      "x": 100,
      "y": 250,
      "sub": "menu"
    },
    {
      "id": "app",
      "label": "menu-service",
      "sub": "cache aside",
      "icon": "☕",
      "w": 170,
      "x": 350,
      "y": 250
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "product:42 TTL 300s",
      "icon": "🟥",
      "w": 170,
      "x": 680,
      "y": 100
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "menus",
      "icon": "🐘",
      "x": 680,
      "y": 400
    },
    {
      "id": "lock",
      "label": "rebuild lock",
      "sub": "SET NX",
      "icon": "🔒",
      "x": 900,
      "y": 250,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Price update",
      "steps": [
        {
          "from": "app",
          "to": "db",
          "label": "UPDATE price = ₹329",
          "note": "Biryani House drops the Chicken Biryani price from ₹349 to ₹329.",
          "vars": {
            "DB_price": "₹329",
            "Cached_price": "₹349"
          }
        },
        {
          "from": "app",
          "to": "redis",
          "label": "DEL menu:101",
          "note": "Delete the cached menu instead of patching it. The next read loads the fresh price.",
          "kind": "ok",
          "vars": {
            "Cached_price": "(none)"
          }
        }
      ]
    },
    {
      "name": "Stampede guard",
      "steps": [
        {
          "at": "redis",
          "label": "popular menu expires at 8:00 PM",
          "note": "menu:101 expires exactly when 1,000 people open it. All 1,000 miss at once.",
          "kind": "warn",
          "vars": {
            "Waiting_requests": "1000",
            "DB_queries": "0"
          }
        },
        {
          "from": "app",
          "to": "lock",
          "label": "SET rebuild:menu:101 NX PX 5000",
          "note": "Only one request wins the rebuild lock."
        },
        {
          "from": "app",
          "to": "db",
          "label": "one query, not 1,000",
          "note": "The winner reloads the menu. The others wait 50 ms or get the old copy.",
          "kind": "ok",
          "vars": {
            "DB_queries": "1"
          }
        }
      ]
    },
    {
      "name": "Miss then hit",
      "steps": [
        {
          "from": "client",
          "to": "app",
          "label": "GET menu",
          "note": "Ravi opens the menu.",
          "vars": {
            "Cached_price": "(none)"
          }
        },
        {
          "from": "app",
          "to": "redis",
          "label": "GET menu:101, nil",
          "note": "Miss, because it was just deleted."
        },
        {
          "from": "app",
          "to": "db",
          "label": "SELECT",
          "note": "Load the fresh menu (about 20 ms)."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "SETEX menu:101 600",
          "note": "Cache it again.",
          "vars": {
            "Cached_price": "₹329"
          }
        },
        {
          "from": "client",
          "to": "app",
          "label": "GET again",
          "note": "Priya opens the same menu."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "hit, under 1 ms",
          "note": "She sees ₹329 too.",
          "kind": "ok"
        }
      ]
    }
  ]
};
