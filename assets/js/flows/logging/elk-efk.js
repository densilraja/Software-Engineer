FLOWS["logging/elk-efk"] = {
  "title": "EFK log shipping pipeline",
  "nodes": [
    {
      "id": "pod",
      "label": "K8s Pods",
      "sub": "stdout JSON",
      "icon": "📦",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "fb",
      "label": "Fluent Bit",
      "sub": "DaemonSet",
      "icon": "🚚",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "es",
      "label": "Elasticsearch",
      "sub": "inverted index",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "kb",
      "label": "Kibana",
      "sub": "search (KQL)",
      "icon": "🔍",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Collect & search",
      "steps": [
        {
          "from": "pod",
          "to": "fb",
          "label": "tail /var/log",
          "note": "Fluent Bit reads container stdout without touching app code.",
          "vars": {
            "Read": "stdout of 42 pods"
          }
        },
        {
          "from": "fb",
          "to": "es",
          "label": "bulk JSON",
          "note": "Batches parsed JSON documents into daily Elasticsearch indexes.",
          "vars": {
            "Index": "logs-2026.12.19"
          }
        },
        {
          "from": "es",
          "to": "kb",
          "label": "query results",
          "kind": "ok",
          "note": "Engineers search across all pods in milliseconds.",
          "vars": {
            "Search": "order 48213, 0.3s"
          }
        }
      ]
    }
  ]
};
