FLOWS["elasticsearch/commands"] = {
  "title": "curl the REST API",
  "nodes": [
    {
      "id": "you",
      "label": "You",
      "sub": "curl / Kibana Dev Tools",
      "icon": "🧑‍💻",
      "x": 120,
      "y": 260,
      "w": 170
    },
    {
      "id": "es",
      "label": "Elasticsearch",
      "sub": ":9200",
      "icon": "🔎",
      "x": 500,
      "y": 260,
      "w": 150
    },
    {
      "id": "health",
      "label": "_cluster/health",
      "sub": "green/yellow/red",
      "icon": "🩺",
      "x": 850,
      "y": 110,
      "w": 160
    },
    {
      "id": "idx",
      "label": "products index",
      "sub": "docs + mapping",
      "icon": "📇",
      "x": 850,
      "y": 410,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Everyday calls",
      "steps": [
        {
          "from": "you",
          "to": "es",
          "label": "GET _cat/indices?v",
          "note": "List indices with doc counts and size.",
          "code": "curl -s localhost:9200/_cat/indices?v"
        },
        {
          "from": "es",
          "to": "health",
          "label": "GET _cluster/health",
          "kind": "ok",
          "note": "Green means all primaries and replicas are allocated."
        },
        {
          "from": "you",
          "to": "idx",
          "label": "PUT products/_doc/1",
          "note": "Index a document.",
          "code": "curl -XPUT localhost:9200/products/_doc/1 -H 'Content-Type: application/json' -d '{\"title\":\"Nike Running Shoes\"}'"
        },
        {
          "from": "you",
          "to": "idx",
          "label": "GET products/_search",
          "kind": "ok",
          "note": "Search it."
        }
      ]
    }
  ]
};
