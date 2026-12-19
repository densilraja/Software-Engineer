FLOWS["grafana/loki-logs"] = {
  "title": "Logs: collect with labels, store cheap, query with LogQL",
  "nodes": [
    {
      "id": "pod",
      "label": "orders pod",
      "sub": "JSON to stdout",
      "icon": "☕",
      "x": 110,
      "y": 120
    },
    {
      "id": "alloy",
      "label": "Alloy / Promtail",
      "sub": "DaemonSet + K8s labels",
      "icon": "🦊",
      "w": 200,
      "x": 380,
      "y": 120
    },
    {
      "id": "loki",
      "label": "Loki",
      "sub": "index labels only",
      "icon": "📜",
      "x": 680,
      "y": 120
    },
    {
      "id": "s3",
      "label": "S3 chunks",
      "sub": "compressed lines",
      "icon": "🪣",
      "x": 900,
      "y": 300,
      "w": 140
    },
    {
      "id": "graf",
      "label": "Grafana Explore",
      "sub": "LogQL",
      "icon": "📊",
      "w": 170,
      "x": 380,
      "y": 400
    },
    {
      "id": "tempo",
      "label": "Tempo",
      "sub": "trace abc123",
      "icon": "🧵",
      "x": 680,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Ingest",
      "steps": [
        {
          "from": "pod",
          "to": "alloy",
          "label": "tail container logs",
          "note": "The agent reads log files on each node.",
          "vars": {
            "Line": "\"payment timeout order=48213\""
          }
        },
        {
          "from": "alloy",
          "to": "loki",
          "label": "{namespace=shop, app=orders, level=error}",
          "note": "Only a few bounded labels are attached and indexed.",
          "vars": {
            "Labels": "shop, orders, error"
          }
        },
        {
          "from": "loki",
          "to": "s3",
          "label": "store compressed chunks",
          "kind": "ok",
          "note": "Log content isn't indexed, that's why it's cheap.",
          "vars": {
            "Stored": "compressed in S3"
          }
        }
      ]
    },
    {
      "name": "Query",
      "steps": [
        {
          "from": "graf",
          "to": "loki",
          "label": "{app=\"orders\"} |= \"ERROR\" | json",
          "note": "Labels choose streams; filters and parsers scan the lines.",
          "vars": {
            "Search": "ERROR in order-service"
          }
        },
        {
          "from": "loki",
          "to": "s3",
          "label": "fetch matching chunks in parallel",
          "note": "Fetch matching chunks in parallel"
        },
        {
          "from": "loki",
          "to": "graf",
          "label": "lines + parsed fields",
          "kind": "ok",
          "note": "Lines + parsed fields",
          "vars": {
            "Matches": "214 lines"
          }
        },
        {
          "from": "graf",
          "to": "tempo",
          "label": "traceId → open trace",
          "kind": "ok",
          "note": "A derived field links each log line to its trace.",
          "vars": {
            "Trace": "opened for order #48213"
          }
        }
      ]
    }
  ]
};
