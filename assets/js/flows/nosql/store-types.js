FLOWS["nosql/store-types"] = {
  "title": "Matching query to store type",
  "nodes": [
    {
      "id": "q",
      "label": "Query Pattern",
      "sub": "access shape",
      "icon": "❓",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "kv",
      "label": "Key-Value",
      "sub": "GET k",
      "icon": "⚡",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 355
    },
    {
      "id": "doc",
      "label": "Document",
      "sub": "nested JSON",
      "icon": "🍃",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 355
    },
    {
      "id": "col",
      "label": "Wide-Column",
      "sub": "time series",
      "icon": "👁️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 355
    },
    {
      "id": "gr",
      "label": "Graph",
      "sub": "N-hop edges",
      "icon": "🕸️",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Pick by shape",
      "steps": [
        {
          "from": "q",
          "to": "kv",
          "label": "lookup by ID",
          "note": "Session / cache → Redis or DynamoDB.",
          "vars": {
            "Session": "Redis"
          }
        },
        {
          "from": "q",
          "to": "doc",
          "label": "varying fields",
          "note": "Catalog / CMS → MongoDB.",
          "vars": {
            "Menu": "MongoDB"
          }
        },
        {
          "from": "q",
          "to": "col",
          "label": "100k writes/s",
          "note": "Chat / IoT → Cassandra.",
          "vars": {
            "GPS_pings": "Cassandra"
          }
        },
        {
          "from": "q",
          "to": "gr",
          "label": "fraud ring",
          "kind": "ok",
          "note": "Multi-hop graph → Neo4j.",
          "vars": {
            "Fraud_ring": "Neo4j"
          }
        }
      ]
    }
  ]
};
