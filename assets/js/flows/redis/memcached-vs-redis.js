FLOWS["redis/memcached-vs-redis"] = {
  "title": "Caching a restaurant profile with either one",
  "nodes": [
    {
      "id": "app",
      "label": "restaurant-service",
      "sub": "read user 42",
      "icon": "🍃",
      "x": 140,
      "y": 260
    },
    {
      "id": "mc",
      "label": "Memcached",
      "sub": "strings only",
      "icon": "🧊",
      "x": 420,
      "y": 120
    },
    {
      "id": "rd",
      "label": "Redis",
      "sub": "types + persistence",
      "icon": "⚡",
      "x": 420,
      "y": 400
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "source of truth",
      "icon": "🗄️",
      "x": 720,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Miss then hit",
      "steps": [
        {
          "from": "app",
          "to": "mc",
          "label": "GET restaurant:101",
          "note": "With Memcached: a miss.",
          "vars": {
            "Cache": "empty"
          }
        },
        {
          "from": "app",
          "to": "db",
          "label": "SELECT restaurant 101",
          "note": "Load from MySQL."
        },
        {
          "from": "app",
          "to": "rd",
          "label": "SET restaurant:101 EX 300",
          "note": "With Redis the same cache aside pattern works, plus types, persistence and replication if you need them later.",
          "vars": {
            "Cache": "filled"
          }
        },
        {
          "from": "app",
          "to": "rd",
          "label": "next read from memory",
          "note": "The next read takes under a millisecond. Both tools do this part equally well.",
          "kind": "ok",
          "code": "redis-cli SET restaurant:101 '{\"name\":\"Biryani House\"}' EX 300\nredis-cli GET restaurant:101",
          "lang": "bash"
        }
      ]
    }
  ]
};
