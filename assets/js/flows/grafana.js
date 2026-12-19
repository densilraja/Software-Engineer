FLOWS["grafana"] = {
  "title": "One Grafana dashboard to find why checkout got slow at 8:05 PM",
  "nodes": [
    {
      "id": "user",
      "label": "Engineer",
      "sub": "browser",
      "icon": "🧑‍💻",
      "x": 90,
      "y": 260,
      "w": 140
    },
    {
      "id": "grafana",
      "label": "Grafana",
      "sub": "dashboards",
      "icon": "📊",
      "x": 330,
      "y": 260
    },
    {
      "id": "vars",
      "label": "Variables",
      "sub": "$env · $service",
      "icon": "🎛️",
      "x": 330,
      "y": 90
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "metrics",
      "icon": "🔥",
      "x": 640,
      "y": 90
    },
    {
      "id": "loki",
      "label": "Loki",
      "sub": "logs",
      "icon": "📜",
      "x": 640,
      "y": 260
    },
    {
      "id": "tempo",
      "label": "Tempo",
      "sub": "traces",
      "icon": "🧵",
      "x": 640,
      "y": 430
    },
    {
      "id": "alert",
      "label": "Grafana Alerting",
      "sub": "contact points",
      "icon": "🚨",
      "w": 165,
      "x": 330,
      "y": 440
    },
    {
      "id": "oncall",
      "label": "Slack / Email",
      "icon": "📣",
      "x": 900,
      "y": 260,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Alerting",
      "steps": [
        {
          "from": "alert",
          "to": "prom",
          "label": "eval every 1m",
          "note": "Grafana-managed alert rules query any data source on a schedule.",
          "vars": {
            "Rule": "checkout errors > 5%"
          }
        },
        {
          "from": "prom",
          "to": "alert",
          "label": "error rate 7%",
          "kind": "err",
          "note": "Threshold crossed for the pending period.",
          "vars": {
            "Error_rate": "7%"
          }
        },
        {
          "from": "alert",
          "to": "oncall",
          "label": "notification policy → #payments-oncall",
          "kind": "err",
          "note": "Notification policies route by labels to contact points, with grouping and mute timings.",
          "vars": {
            "Sent_to": "#payments-oncall"
          }
        },
        {
          "from": "oncall",
          "to": "grafana",
          "label": "link to panel",
          "note": "The alert links straight to the dashboard panel with the right time range.",
          "vars": {
            "Opened": "Orders API panel"
          }
        }
      ]
    },
    {
      "name": "Debug a latency spike",
      "steps": [
        {
          "from": "user",
          "to": "grafana",
          "label": "open 'Orders API' dashboard",
          "note": "Dashboards are JSON, so keep them in git (provisioning or Terraform).",
          "vars": {
            "Dashboard": "Orders API"
          }
        },
        {
          "from": "vars",
          "to": "grafana",
          "label": "$env=prod $service=orders",
          "note": "Template variables let one dashboard serve every service and environment.",
          "vars": {
            "Filter": "prod, order-service"
          }
        },
        {
          "from": "grafana",
          "to": "prom",
          "label": "histogram_quantile(0.99, …)",
          "note": "Each panel sends its query to a data source."
        },
        {
          "from": "prom",
          "to": "grafana",
          "label": "p99 = 2.4 s ⚠",
          "kind": "warn",
          "note": "The p99 latency panel shows a spike at 14:05 (RED method: Rate, Errors, Duration).",
          "vars": {
            "p99_checkout": "2.4s at 8:05 PM"
          }
        },
        {
          "from": "user",
          "to": "grafana",
          "label": "Explore → split view",
          "note": "Jump from the metric to logs for the same time range and labels."
        },
        {
          "from": "grafana",
          "to": "loki",
          "label": "{app=\"orders\"} |= \"timeout\"",
          "note": "LogQL: Loki indexes only labels, not full text, which keeps it cheap.",
          "vars": {
            "Logs": "timeout lines"
          }
        },
        {
          "from": "loki",
          "to": "grafana",
          "label": "traceId=9f2c…",
          "note": "A log line carries a trace id.",
          "vars": {
            "Trace": "9f2c (order #48213)"
          }
        },
        {
          "from": "grafana",
          "to": "tempo",
          "label": "trace 9f2c",
          "note": "Click through to the distributed trace."
        },
        {
          "from": "tempo",
          "to": "grafana",
          "label": "db span 2.1 s",
          "kind": "err",
          "note": "The trace shows a slow database call.",
          "vars": {
            "Slow_part": "payment DB call 2.1s"
          }
        }
      ]
    }
  ]
};
