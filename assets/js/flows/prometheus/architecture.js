FLOWS["prometheus/architecture"] = {
  "title": "Discover → scrape → store → evaluate rules → alert / dashboard",
  "nodes": [
    {
      "id": "sd",
      "label": "Service discovery",
      "sub": "Kubernetes API",
      "icon": "🧭",
      "w": 170,
      "x": 120,
      "y": 90
    },
    {
      "id": "app1",
      "label": "orders pod",
      "sub": "/actuator/prometheus",
      "icon": "☕",
      "w": 180,
      "x": 120,
      "y": 270
    },
    {
      "id": "node",
      "label": "node_exporter",
      "sub": ":9100/metrics",
      "icon": "🖥️",
      "w": 160,
      "x": 120,
      "y": 430
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "scrape every 15s",
      "icon": "🔥",
      "w": 170,
      "x": 440,
      "y": 270
    },
    {
      "id": "tsdb",
      "label": "TSDB",
      "sub": "WAL + blocks, 15d",
      "icon": "💾",
      "x": 440,
      "y": 450
    },
    {
      "id": "am",
      "label": "Alertmanager",
      "sub": "route & dedupe",
      "icon": "🚨",
      "w": 160,
      "x": 780,
      "y": 120
    },
    {
      "id": "graf",
      "label": "Grafana",
      "sub": "PromQL dashboards",
      "icon": "📊",
      "w": 160,
      "x": 780,
      "y": 300
    },
    {
      "id": "pd",
      "label": "On-call",
      "sub": "PagerDuty/Slack",
      "icon": "📟",
      "w": 150,
      "x": 780,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Scrape cycle",
      "steps": [
        {
          "from": "sd",
          "to": "prom",
          "label": "current targets",
          "note": "Prometheus watches the platform for targets.",
          "vars": {
            "Targets": "orders pod + node"
          }
        },
        {
          "from": "prom",
          "to": "app1",
          "label": "GET /actuator/prometheus",
          "note": "It pulls metrics over HTTP.",
          "vars": {
            "Orders_today": "1027"
          }
        },
        {
          "from": "prom",
          "to": "node",
          "label": "GET /metrics",
          "note": "Same for exporters."
        },
        {
          "from": "prom",
          "to": "tsdb",
          "label": "append samples",
          "kind": "ok",
          "note": "Each series gets a new (timestamp, value) sample; up=1 recorded.",
          "vars": {
            "up": "1"
          }
        },
        {
          "from": "graf",
          "to": "prom",
          "label": "PromQL query",
          "kind": "ok",
          "note": "Dashboards query the HTTP API.",
          "vars": {
            "Dashboard": "Orders per minute"
          }
        }
      ]
    },
    {
      "name": "Alert",
      "steps": [
        {
          "at": "app1",
          "label": "pod crashes",
          "kind": "err",
          "note": "Pod crashes",
          "vars": {
            "Pod": "crashed at 9:12 PM"
          }
        },
        {
          "from": "prom",
          "to": "app1",
          "label": "scrape fails → up=0",
          "kind": "warn",
          "note": "Pull model: Prometheus itself notices the target is down.",
          "vars": {
            "up": "0"
          }
        },
        {
          "from": "prom",
          "to": "am",
          "label": "alert TargetDown firing",
          "note": "Rule condition held for the 'for' duration.",
          "vars": {
            "Alert": "TargetDown firing"
          }
        },
        {
          "from": "am",
          "to": "pd",
          "label": "grouped notification",
          "kind": "ok",
          "note": "Alertmanager routes it to the owning team.",
          "vars": {
            "Paged": "orders team"
          }
        }
      ]
    }
  ]
};
