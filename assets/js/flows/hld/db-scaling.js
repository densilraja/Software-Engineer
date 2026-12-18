FLOWS["hld/db-scaling"] = {
  "title": "Routing reads to replicas and writes to the right shard",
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
          "label": "GET user:Densil",
          "note": "Hot reads are served from cache first."
        },
        {
          "from": "cache",
          "to": "app",
          "label": "miss",
          "kind": "warn",
          "note": "Fall through to the database tier."
        },
        {
          "from": "app",
          "to": "proxy",
          "label": "read user Densil",
          "note": "The router picks the shard from the key."
        },
        {
          "from": "proxy",
          "to": "r1",
          "label": "replica of shard 1",
          "kind": "ok",
          "note": "Reads go to replicas, keeping primaries free for writes."
        }
      ]
    },
    {
      "name": "Write",
      "steps": [
        {
          "from": "app",
          "to": "proxy",
          "label": "update user Ravi",
          "note": "Writes must hit a primary."
        },
        {
          "from": "proxy",
          "to": "p2",
          "label": "shard 2 primary",
          "kind": "ok",
          "note": "Each primary only handles its slice of writes."
        },
        {
          "from": "p2",
          "to": "r2",
          "label": "replicate",
          "note": "Replicas catch up asynchronously."
        },
        {
          "from": "app",
          "to": "cache",
          "label": "DEL user:Ravi",
          "kind": "ok",
          "note": "Invalidate the cached copy."
        }
      ]
    }
  ]
};
