FLOWS["hld/db-scaling"] = {
  "title": "Reads to replicas, writes to the right shard",
  "nodes": [
    {
      "id": "app",
      "label": "App tier",
      "sub": "read/write split",
      "icon": "🖥️",
      "x": 100,
      "y": 250
    },
    {
      "id": "cache",
      "label": "Redis",
      "sub": "hot reads",
      "icon": "⚡",
      "x": 340,
      "y": 80
    },
    {
      "id": "proxy",
      "label": "DB proxy / router",
      "sub": "PgBouncer · shard map",
      "icon": "🧭",
      "w": 190,
      "x": 360,
      "y": 300
    },
    {
      "id": "p1",
      "label": "Shard 1 primary",
      "sub": "users A–M",
      "icon": "👑",
      "w": 170,
      "x": 680,
      "y": 150
    },
    {
      "id": "r1",
      "label": "Shard 1 replica",
      "sub": "reads",
      "icon": "📘",
      "w": 160,
      "x": 900,
      "y": 150
    },
    {
      "id": "p2",
      "label": "Shard 2 primary",
      "sub": "users N–Z",
      "icon": "👑",
      "w": 170,
      "x": 680,
      "y": 400
    },
    {
      "id": "r2",
      "label": "Shard 2 replica",
      "sub": "reads",
      "icon": "📘",
      "w": 160,
      "x": 900,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Read",
      "steps": [
        {
          "from": "app",
          "to": "cache",
          "label": "GET user:densil",
          "note": "Profile reads try the cache first.",
          "vars": {
            "Shard": "-",
            "Served_by": "-"
          }
        },
        {
          "from": "cache",
          "to": "app",
          "label": "miss",
          "note": "Not cached."
        },
        {
          "from": "app",
          "to": "proxy",
          "label": "read user densil",
          "note": "The router hashes the user id to pick a shard.",
          "vars": {
            "Shard": "1"
          }
        },
        {
          "from": "proxy",
          "to": "r1",
          "label": "replica of shard 1",
          "note": "Reads go to a replica so the primary stays free for writes.",
          "kind": "ok",
          "vars": {
            "Served_by": "shard 1 replica"
          }
        }
      ]
    },
    {
      "name": "Write",
      "steps": [
        {
          "from": "app",
          "to": "proxy",
          "label": "update user ravi",
          "note": "Ravi changes his address.",
          "vars": {
            "Shard": "2"
          }
        },
        {
          "from": "proxy",
          "to": "p2",
          "label": "shard 2 primary",
          "note": "Each primary handles only its own slice of users.",
          "vars": {
            "Served_by": "shard 2 primary"
          }
        },
        {
          "from": "p2",
          "to": "r2",
          "label": "replicate",
          "note": "Replicas catch up a few milliseconds later."
        },
        {
          "from": "app",
          "to": "cache",
          "label": "DEL user:ravi",
          "note": "The old cached profile is removed.",
          "kind": "ok"
        }
      ]
    }
  ]
};
