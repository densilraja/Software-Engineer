FLOWS["elasticsearch"] = {
  "title": "\"biryani near me\": indexing dishes and searching them",
  "nodes": [
    {
      "id": "app",
      "label": "catalog-service",
      "sub": "food app",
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
      "label": "MySQL",
      "sub": "menus",
      "icon": "🗄️",
      "x": 110,
      "y": 450,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Index a dish",
      "steps": [
        {
          "from": "db",
          "to": "app",
          "label": "dish saved: Hyderabadi Chicken Biryani",
          "note": "Biryani House adds a new dish. MySQL stays the source of truth; search gets a copy.",
          "vars": {
            "Dish_id": "9031",
            "Indexed": "no"
          }
        },
        {
          "from": "app",
          "to": "coord",
          "label": "PUT dishes/_doc/9031",
          "note": "The dish is sent as JSON with name, restaurant, price and location."
        },
        {
          "from": "coord",
          "to": "s0",
          "label": "hash(9031) % shards = 0",
          "note": "The id decides which primary shard stores it."
        },
        {
          "from": "s0",
          "to": "r0",
          "label": "replicate",
          "note": "The text is split into words (hyderabadi, chicken, biryani) and a replica copy is kept on another node.",
          "kind": "ok",
          "vars": {
            "Indexed": "yes, searchable in 1 s"
          }
        }
      ]
    },
    {
      "name": "Search",
      "steps": [
        {
          "from": "app",
          "to": "coord",
          "label": "match: \"chiken biryani\"",
          "note": "Ravi types with a spelling mistake. Fuzzy matching still works.",
          "vars": {
            "Query": "chiken biryani",
            "Hits": "-"
          }
        },
        {
          "from": "coord",
          "to": "s0",
          "label": "query phase",
          "note": "Every shard finds its best matches in parallel."
        },
        {
          "from": "coord",
          "to": "s1",
          "label": "query phase",
          "note": "Including the other shard."
        },
        {
          "from": "coord",
          "to": "app",
          "label": "top 10 by score, 38 ms",
          "note": "Results are merged and ranked. Biryani House is first because it is close and highly rated.",
          "kind": "ok",
          "vars": {
            "Hits": "214",
            "Took": "38 ms"
          }
        }
      ]
    }
  ]
};
