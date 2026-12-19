FLOWS["elasticsearch/commands"] = {
  "title": "Hands-on: index a dish and search it with curl",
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
      "label": "dishes index",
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
          "note": "See the dishes index with its document count and size.",
          "vars": {
            "Docs": "184,220"
          },
          "code": "curl -s localhost:9200/_cat/indices?v"
        },
        {
          "from": "es",
          "to": "health",
          "label": "GET _cluster/health",
          "note": "Green: every primary and replica shard is placed."
        },
        {
          "from": "you",
          "to": "idx",
          "label": "PUT dishes/_doc/9031",
          "note": "Add the new biryani dish.",
          "vars": {
            "Docs": "184,221"
          },
          "code": "curl -XPUT localhost:9200/products/_doc/1 -H 'Content-Type: application/json' -d '{\"title\":\"Nike Running Shoes\"}'"
        },
        {
          "from": "you",
          "to": "idx",
          "label": "GET dishes/_search?q=biryani",
          "note": "Search it. It appears within a second.",
          "kind": "ok"
        }
      ]
    }
  ]
};
