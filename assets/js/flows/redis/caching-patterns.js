FLOWS["redis/caching-patterns"] = {
  "title": "Cache-aside: hit, miss, invalidate on write, and stampede",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "icon": "📱",
      "x": 100,
      "y": 250
    },
    {
      "id": "app",
      "label": "Product service",
      "sub": "cache-aside",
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
      "label": "PostgreSQL",
      "sub": "source of truth",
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
      "name": "Update",
      "steps": [
        {
          "from": "app",
          "to": "db",
          "label": "UPDATE price",
          "note": "Write to the source of truth first."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "DEL product:42",
          "kind": "ok",
          "note": "Invalidate instead of updating: the next read reloads fresh data."
        }
      ]
    },
    {
      "name": "Stampede guard",
      "steps": [
        {
          "at": "redis",
          "label": "hot key expires",
          "kind": "warn",
          "note": "1000 concurrent requests miss at once."
        },
        {
          "from": "app",
          "to": "lock",
          "label": "SET lock NX PX 5000",
          "note": "Only one request wins the rebuild lock."
        },
        {
          "from": "app",
          "to": "db",
          "label": "one query",
          "kind": "ok",
          "note": "The winner loads and refills; others wait briefly or serve stale data."
        }
      ]
    },
    {
      "name": "Miss then hit",
      "steps": [
        {
          "from": "client",
          "to": "app",
          "label": "GET /products/42",
          "note": "GET /products/42"
        },
        {
          "from": "app",
          "to": "redis",
          "label": "GET product:42 → nil",
          "kind": "warn",
          "note": "Cache miss."
        },
        {
          "from": "app",
          "to": "db",
          "label": "SELECT … WHERE id=42",
          "note": "Load from the database (~20 ms)."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "SETEX product:42 300 {…}",
          "note": "Fill the cache with a TTL."
        },
        {
          "from": "client",
          "to": "app",
          "label": "GET again",
          "note": "GET again"
        },
        {
          "from": "app",
          "to": "redis",
          "label": "hit (<1 ms)",
          "kind": "ok",
          "note": "Subsequent reads skip the database."
        }
      ]
    }
  ]
};
