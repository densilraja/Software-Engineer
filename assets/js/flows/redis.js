FLOWS["redis"] = {
  "title": "Redis in the food app: fast menus, and surviving a crash",
  "nodes": [
    {
      "id": "client",
      "label": "Ravi's app",
      "icon": "📱",
      "x": 90,
      "y": 260,
      "w": 120,
      "sub": "menu screen"
    },
    {
      "id": "app",
      "label": "menu-service",
      "sub": "Spring Boot",
      "icon": "🖥️",
      "x": 280,
      "y": 260
    },
    {
      "id": "redis",
      "label": "Redis primary",
      "sub": "single-threaded loop",
      "icon": "⚡",
      "w": 175,
      "x": 540,
      "y": 140
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "menus",
      "icon": "🗄️",
      "kind": "db",
      "x": 540,
      "y": 400
    },
    {
      "id": "aof",
      "label": "AOF / RDB",
      "sub": "persistence",
      "icon": "💾",
      "x": 820,
      "y": 60
    },
    {
      "id": "replica",
      "label": "Replica",
      "sub": "read-only",
      "icon": "🪞",
      "x": 820,
      "y": 220
    },
    {
      "id": "sentinel",
      "label": "Sentinel",
      "sub": "failover",
      "icon": "👁️",
      "x": 820,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Cache aside read",
      "steps": [
        {
          "from": "client",
          "to": "app",
          "label": "GET /restaurants/101/menu",
          "note": "Ravi opens Biryani House. 20,000 people open restaurant menus every minute at dinner time.",
          "vars": {
            "Key": "menu:101",
            "Cache": "empty",
            "Response": "-"
          }
        },
        {
          "from": "app",
          "to": "redis",
          "label": "GET menu:101",
          "note": "menu-service checks Redis first."
        },
        {
          "from": "redis",
          "to": "app",
          "label": "(nil) miss",
          "note": "Nobody has opened this menu in the last 10 minutes."
        },
        {
          "from": "app",
          "to": "db",
          "label": "SELECT 84 items for restaurant 101",
          "note": "MySQL builds the menu with prices and photos."
        },
        {
          "from": "db",
          "to": "app",
          "label": "rows",
          "note": "Data comes back."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "SET menu:101 ... EX 600",
          "note": "Store it for 10 minutes so a price change shows up within that time at worst.",
          "vars": {
            "Cache": "filled (10 min)"
          }
        },
        {
          "from": "app",
          "to": "client",
          "label": "200 in 45 ms",
          "note": "The first visitor waits a little.",
          "vars": {
            "Response": "45 ms"
          }
        },
        {
          "from": "client",
          "to": "app",
          "label": "GET same menu",
          "note": "The next 3,000 people open the same restaurant."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "GET menu:101",
          "note": "Check Redis."
        },
        {
          "from": "redis",
          "to": "app",
          "label": "hit",
          "note": "Served from memory."
        },
        {
          "from": "app",
          "to": "client",
          "label": "200 in 3 ms",
          "note": "MySQL never sees these requests. When the restaurant edits a price, the app deletes menu:101 so the next read reloads it.",
          "kind": "ok",
          "vars": {
            "Response": "3 ms"
          }
        }
      ]
    },
    {
      "name": "Durability and failover",
      "steps": [
        {
          "from": "app",
          "to": "redis",
          "label": "INCR orders_today:101",
          "note": "Counting today's orders for the restaurant dashboard.",
          "vars": {
            "Primary": "redis-1",
            "orders_today": "212"
          }
        },
        {
          "from": "redis",
          "to": "aof",
          "label": "append to AOF",
          "note": "Every write is logged and flushed to disk once a second."
        },
        {
          "from": "redis",
          "to": "replica",
          "label": "replicate",
          "note": "A replica gets the same write stream."
        },
        {
          "at": "redis",
          "label": "primary crashes",
          "note": "The redis-1 VM dies at 9:10 PM.",
          "kind": "err",
          "vars": {
            "Primary": "down"
          }
        },
        {
          "from": "sentinel",
          "to": "replica",
          "label": "promote replica",
          "note": "Sentinels agree it is down and promote the replica.",
          "vars": {
            "Primary": "redis-2"
          }
        },
        {
          "from": "sentinel",
          "to": "app",
          "label": "new primary address",
          "note": "menu-service asks Sentinel and reconnects within seconds. Menus keep loading.",
          "kind": "ok"
        }
      ]
    }
  ]
};
