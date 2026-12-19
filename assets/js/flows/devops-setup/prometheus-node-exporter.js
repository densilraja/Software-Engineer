FLOWS["devops-setup/prometheus-node-exporter"] = {
  "title": "Scraping servers",
  "nodes": [
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": ":9090",
      "icon": "📈",
      "x": 200,
      "y": 260
    },
    {
      "id": "n1",
      "label": "web-1",
      "sub": "node_exporter :9100",
      "icon": "🖥️",
      "x": 560,
      "y": 100
    },
    {
      "id": "n2",
      "label": "web-2",
      "sub": "node_exporter :9100",
      "icon": "🖥️",
      "x": 560,
      "y": 260
    },
    {
      "id": "n3",
      "label": "db-1",
      "sub": "node_exporter :9100",
      "icon": "🗄️",
      "x": 560,
      "y": 420
    },
    {
      "id": "tsdb",
      "label": "TSDB",
      "sub": "/var/lib/prometheus",
      "icon": "💾",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Every 15 seconds",
      "steps": [
        {
          "from": "prom",
          "to": "n1",
          "label": "GET /metrics",
          "note": "Prometheus pulls the current numbers.",
          "vars": {
            "web_1": "up"
          }
        },
        {
          "from": "prom",
          "to": "n2",
          "label": "GET /metrics",
          "note": "Same for each target in the job.",
          "vars": {
            "web_2": "up"
          }
        },
        {
          "from": "prom",
          "to": "n3",
          "label": "timeout",
          "note": "A blocked port shows the target as DOWN.",
          "kind": "err",
          "vars": {
            "web_3": "DOWN"
          }
        },
        {
          "from": "prom",
          "to": "tsdb",
          "label": "store",
          "note": "Samples are written to the local time series database.",
          "kind": "ok",
          "code": "curl -s localhost:9100/metrics | grep node_cpu | head",
          "lang": "bash",
          "vars": {
            "Samples": "stored"
          }
        }
      ]
    }
  ]
};
