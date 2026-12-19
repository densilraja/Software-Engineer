FLOWS["grafana/data-sources"] = {
  "title": "Grafana queries data sources live; it stores only config",
  "nodes": [
    {
      "id": "user",
      "label": "Browser",
      "sub": "opens dashboard",
      "icon": "🧑‍💻",
      "x": 110,
      "y": 250
    },
    {
      "id": "graf",
      "label": "Grafana server",
      "sub": "plugins + auth",
      "icon": "📊",
      "w": 170,
      "x": 380,
      "y": 250
    },
    {
      "id": "gdb",
      "label": "Grafana DB",
      "sub": "dashboards, users, rules",
      "icon": "🗃️",
      "w": 190,
      "x": 380,
      "y": 450
    },
    {
      "id": "prom",
      "label": "Prometheus/Mimir",
      "sub": "PromQL",
      "icon": "🔥",
      "w": 170,
      "x": 780,
      "y": 70
    },
    {
      "id": "loki",
      "label": "Loki",
      "sub": "LogQL",
      "icon": "📜",
      "x": 780,
      "y": 200
    },
    {
      "id": "tempo",
      "label": "Tempo",
      "sub": "TraceQL",
      "icon": "🧵",
      "x": 780,
      "y": 330
    },
    {
      "id": "cw",
      "label": "CloudWatch",
      "sub": "AWS API",
      "icon": "☁️",
      "x": 780,
      "y": 460
    }
  ],
  "scenarios": [
    {
      "name": "Render dashboard",
      "steps": [
        {
          "from": "user",
          "to": "graf",
          "label": "GET /d/orders",
          "note": "GET /d/orders",
          "vars": {
            "Opened": "/d/orders"
          }
        },
        {
          "from": "graf",
          "to": "gdb",
          "label": "load dashboard JSON",
          "note": "Grafana's own DB holds dashboard definitions, not data.",
          "vars": {
            "Loaded": "dashboard layout only"
          }
        },
        {
          "from": "graf",
          "to": "prom",
          "label": "PromQL for metric panels",
          "note": "Each panel's query goes to its data source (server-side, credentials stay in Grafana).",
          "vars": {
            "Orders_per_sec": "38"
          }
        },
        {
          "from": "graf",
          "to": "loki",
          "label": "LogQL for logs panel",
          "note": "LogQL for logs panel",
          "vars": {
            "Error_logs": "214 lines"
          }
        },
        {
          "from": "graf",
          "to": "cw",
          "label": "ALB metrics",
          "note": "Mixed sources on one dashboard.",
          "vars": {
            "Load_balancer_5xx": "31"
          }
        },
        {
          "from": "graf",
          "to": "user",
          "label": "rendered panels",
          "kind": "ok",
          "note": "Data is fetched live every refresh.",
          "vars": {
            "Refresh": "every 30s"
          }
        }
      ]
    }
  ]
};
