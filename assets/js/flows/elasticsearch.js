FLOWS["elasticsearch"] = {
  "title": "Index a product, then search it",
  "nodes": [
    {
      "id": "app",
      "label": "catalog-service",
      "sub": "Spring Data ES",
      "icon": "🛍️",
      "x": 110,
      "y": 260,
      "w": 150
    },
    {
      "id": "coord",
      "label": "Coordinating node",
      "sub": "routes requests",
      "icon": "🧭",
      "x": 360,
      "y": 260,
      "w": 170
    },
    {
      "id": "s0",
      "label": "Shard 0",
      "sub": "primary",
      "icon": "🧩",
      "x": 640,
      "y": 110
    },
    {
      "id": "s1",
      "label": "Shard 1",
      "sub": "primary",
      "icon": "🧩",
      "x": 640,
      "y": 410
    },
    {
      "id": "r0",
      "label": "Replica 0",
      "sub": "other node",
      "icon": "🪞",
      "x": 880,
      "y": 110,
      "w": 130
    },
    {
      "id": "db",
      "label": "PostgreSQL",
      "sub": "source of truth",
      "icon": "🗄️",
      "x": 110,
      "y": 450,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Index",
      "steps": [
        {
          "from": "db",
          "to": "app",
          "label": "product saved",
          "note": "The database stays the source of truth. Search gets a copy."
        },
        {
          "from": "app",
          "to": "coord",
          "label": "PUT products/_doc/42",
          "note": "The document is sent as JSON."
        },
        {
          "from": "coord",
          "to": "s0",
          "label": "hash(id) % shards",
          "note": "The document id decides which primary shard stores it."
        },
        {
          "from": "s0",
          "to": "r0",
          "label": "replicate",
          "kind": "ok",
          "note": "The primary analyses the text into terms, updates its inverted index and copies the change to replicas."
        }
      ]
    },
    {
      "name": "Search",
      "steps": [
        {
          "from": "app",
          "to": "coord",
          "label": "match: \"running shoes\"",
          "note": "A full-text query goes to any node."
        },
        {
          "from": "coord",
          "to": "s0",
          "label": "query phase",
          "note": "Every shard (primary or replica) finds its best matches and scores them."
        },
        {
          "from": "coord",
          "to": "s1",
          "label": "query phase",
          "note": "Shards search in parallel."
        },
        {
          "from": "coord",
          "to": "app",
          "label": "top 10 by score",
          "kind": "ok",
          "note": "The coordinating node merges results, fetches the top documents and returns them in milliseconds."
        }
      ]
    }
  ]
};
