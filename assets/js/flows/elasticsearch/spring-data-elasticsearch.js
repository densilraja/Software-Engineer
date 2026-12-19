FLOWS["elasticsearch/spring-data-elasticsearch"] = {
  "title": "Restaurant edits a dish, search catches up",
  "nodes": [
    {
      "id": "api",
      "label": "MenuController",
      "sub": "save / search",
      "icon": "🌐",
      "x": 110,
      "y": 260,
      "w": 160
    },
    {
      "id": "svc",
      "label": "MenuService",
      "sub": "@Transactional",
      "icon": "☕",
      "x": 350,
      "y": 260,
      "w": 150
    },
    {
      "id": "pg",
      "label": "MySQL",
      "sub": "menus",
      "icon": "🗄️",
      "x": 600,
      "y": 110,
      "w": 150
    },
    {
      "id": "evt",
      "label": "Outbox / Kafka",
      "sub": "ProductChanged",
      "icon": "📨",
      "x": 600,
      "y": 260,
      "w": 150
    },
    {
      "id": "idx",
      "label": "Indexer",
      "sub": "ElasticsearchRepository",
      "icon": "🔄",
      "x": 600,
      "y": 420,
      "w": 180
    },
    {
      "id": "es",
      "label": "Elasticsearch",
      "sub": "products index",
      "icon": "🔎",
      "x": 880,
      "y": 420,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Write path",
      "steps": [
        {
          "from": "api",
          "to": "svc",
          "label": "PUT /dishes/9031 price ₹329",
          "note": "Biryani House lowers a price.",
          "vars": {
            "MySQL": "₹329",
            "Search": "₹349"
          }
        },
        {
          "from": "svc",
          "to": "pg",
          "label": "UPDATE dish",
          "note": "Database first."
        },
        {
          "from": "svc",
          "to": "evt",
          "label": "DishChanged(9031)",
          "note": "An event in the same transaction (outbox) so the change is never missed."
        },
        {
          "from": "evt",
          "to": "idx",
          "label": "consume",
          "note": "The indexer listens for changes."
        },
        {
          "from": "idx",
          "to": "es",
          "label": "save(DishDoc)",
          "note": "Search shows ₹329 about a second later.",
          "kind": "ok",
          "vars": {
            "Search": "₹329"
          }
        }
      ]
    },
    {
      "name": "Read path",
      "steps": [
        {
          "from": "api",
          "to": "es",
          "label": "findByName(\"biryani\")",
          "note": "Search goes to Elasticsearch. The dish details page can still read MySQL.",
          "kind": "ok"
        }
      ]
    }
  ]
};
