FLOWS["grafana/dashboards-panels"] = {
  "title": "From query to panel: RED dashboard for a service",
  "nodes": [
    {
      "id": "q",
      "label": "Query",
      "sub": "sum(rate(…[$__rate_interval]))",
      "icon": "🔍",
      "w": 230,
      "x": 140,
      "y": 120
    },
    {
      "id": "tx",
      "label": "Transform",
      "sub": "rename · join",
      "icon": "🔧",
      "x": 140,
      "y": 300
    },
    {
      "id": "opts",
      "label": "Unit & thresholds",
      "sub": "req/s · green/red",
      "icon": "🎚️",
      "w": 180,
      "x": 140,
      "y": 450
    },
    {
      "id": "rate",
      "label": "RPS panel",
      "sub": "time series",
      "icon": "📈",
      "x": 520,
      "y": 100
    },
    {
      "id": "err",
      "label": "Error % stat",
      "sub": "red ≥ 5%",
      "icon": "🟥",
      "x": 520,
      "y": 250
    },
    {
      "id": "lat",
      "label": "Latency heatmap",
      "sub": "p95 line",
      "icon": "🌡️",
      "w": 170,
      "x": 520,
      "y": 400
    },
    {
      "id": "logs",
      "label": "Logs dashboard",
      "sub": "via data link",
      "icon": "📜",
      "w": 160,
      "x": 850,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Build",
      "steps": [
        {
          "from": "q",
          "to": "rate",
          "label": "rate per uri",
          "note": "A panel runs one or more queries.",
          "vars": {
            "Orders_per_sec": "38"
          }
        },
        {
          "from": "tx",
          "to": "err",
          "label": "5xx / total",
          "note": "Transformations or PromQL compute derived values.",
          "vars": {
            "Error_pct": "7%"
          }
        },
        {
          "from": "opts",
          "to": "err",
          "label": "percent, thresholds",
          "note": "Units and thresholds make the number readable at a glance.",
          "vars": {
            "Colour": "red (over 5%)"
          }
        },
        {
          "from": "q",
          "to": "lat",
          "label": "histogram buckets",
          "note": "Heatmaps show the full latency distribution.",
          "vars": {
            "Slowest_checkouts": "2.4s"
          }
        },
        {
          "from": "err",
          "to": "logs",
          "label": "click → logs, same time range",
          "kind": "ok",
          "note": "Data links let you drill down from a red number to the cause.",
          "vars": {
            "Drill_down": "logs 8:00 to 8:15 PM"
          }
        }
      ]
    }
  ]
};
