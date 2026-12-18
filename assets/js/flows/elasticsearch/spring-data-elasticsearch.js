FLOWS["elasticsearch/spring-data-elasticsearch"] = {
  "title": "Keep the search index in sync with the database",
  "nodes": [
    {
      "id": "api",
      "label": "ProductController",
      "sub": "save / search",
      "icon": "🌐",
      "x": 110,
      "y": 260,
      "w": 160
    },
    {
      "id": "svc",
      "label": "ProductService",
      "sub": "@Transactional",
      "icon": "☕",
      "x": 350,
      "y": 260,
      "w": 150
    },
    {
      "id": "pg",
      "label": "PostgreSQL",
      "sub": "source of truth",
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
          "label": "PUT /products/42",
          "note": "A product is edited."
        },
        {
          "from": "svc",
          "to": "pg",
          "label": "UPDATE product",
          "note": "Write to the database first."
        },
        {
          "from": "svc",
          "to": "evt",
          "label": "ProductChanged(42)",
          "note": "Publish an event in the same transaction (outbox) so the index update can't be lost."
        },
        {
          "from": "evt",
          "to": "idx",
          "label": "consume",
          "note": "An indexer listens for changes."
        },
        {
          "from": "idx",
          "to": "es",
          "label": "save(ProductDoc)",
          "kind": "ok",
          "note": "It writes a search-shaped document. The index is updated within about a second (refresh interval)."
        }
      ]
    },
    {
      "name": "Read path",
      "steps": [
        {
          "from": "api",
          "to": "es",
          "label": "findByTitle(\"shoe\")",
          "kind": "ok",
          "note": "Searches go straight to Elasticsearch; details pages can still read Postgres."
        }
      ]
    }
  ]
};
