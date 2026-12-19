FLOWS["redis/memcached-vs-redis"] = {
  "title": "Cache aside with either",
  "nodes": [
    {
      "id": "app",
      "label": "App",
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
          "label": "GET user:42",
          "note": "A miss in either cache."
        },
        {
          "from": "app",
          "to": "db",
          "label": "SELECT",
          "note": "Load from the database."
        },
        {
          "from": "app",
          "to": "rd",
          "label": "SET user:42 EX 300",
          "note": "Store it in the cache with a TTL.",
          "kind": "ok"
        },
        {
          "from": "app",
          "to": "rd",
          "label": "next read",
          "note": "The next read is served from memory.",
          "kind": "ok",
          "code": "redis-cli SET user:42 '{\"name\":\"Asha\"}' EX 300\nredis-cli GET user:42",
          "lang": "bash"
        }
      ]
    }
  ]
};
