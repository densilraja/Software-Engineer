FLOWS["spring-boot/caching-redis"] = {
  "title": "Ravi opens the Paradise menu twice",
  "nodes": [
    {
      "id": "app",
      "label": "App",
      "sub": "GET /menu/42",
      "icon": "📱",
      "x": 110,
      "y": 260
    },
    {
      "id": "proxy",
      "label": "Cache proxy",
      "sub": "@Cacheable",
      "icon": "🧠",
      "x": 350,
      "y": 260
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "menu::42",
      "icon": "⚡",
      "x": 590,
      "y": 120
    },
    {
      "id": "svc",
      "label": "MenuService",
      "sub": "real method",
      "icon": "⚙️",
      "x": 590,
      "y": 400
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "menu tables",
      "icon": "🗄️",
      "x": 850,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "First and second open",
      "steps": [
        {
          "from": "app",
          "to": "proxy",
          "label": "menu(42)",
          "note": "The call goes through the Spring proxy."
        },
        {
          "from": "proxy",
          "to": "redis",
          "label": "GET menu::42",
          "note": "Not cached yet.",
          "vars": {
            "Cache": "miss"
          }
        },
        {
          "from": "proxy",
          "to": "svc",
          "label": "call method",
          "note": "Only on a miss."
        },
        {
          "from": "svc",
          "to": "db",
          "label": "3 queries",
          "note": "Menu, dishes, prices.",
          "vars": {
            "DB_time": "40 ms"
          }
        },
        {
          "from": "svc",
          "to": "redis",
          "label": "SET with 10 min TTL",
          "note": "Stored as JSON.",
          "kind": "ok",
          "vars": {
            "Cached": "menu::42, TTL 600 s"
          }
        },
        {
          "from": "app",
          "to": "redis",
          "label": "second open",
          "note": "The proxy finds it in Redis.",
          "kind": "ok",
          "vars": {
            "Cache": "hit",
            "Time": "2 ms"
          }
        }
      ]
    },
    {
      "name": "Price change",
      "steps": [
        {
          "from": "svc",
          "to": "db",
          "label": "Biryani ₹299 to ₹279",
          "note": "Owner updates the price."
        },
        {
          "from": "svc",
          "to": "redis",
          "label": "@CacheEvict menu::42",
          "note": "Next read loads the new price.",
          "kind": "ok",
          "vars": {
            "Cache": "evicted",
            "Next_price": "₹279"
          },
          "code": "@Cacheable(cacheNames = \"menu\", key = \"#restaurantId\")\npublic MenuDto menu(long restaurantId) { return repo.loadMenu(restaurantId); }\n\n@CacheEvict(cacheNames = \"menu\", key = \"#cmd.restaurantId()\")\npublic void updatePrice(UpdatePrice cmd) { ... }",
          "lang": "java"
        }
      ]
    }
  ]
};
