FLOWS["grafana/commands"] = {
  "title": "Automate Grafana: token → API → data source, dashboard, deploy annotation",
  "nodes": [
    {
      "id": "ci",
      "label": "Script / CI",
      "sub": "curl + token",
      "icon": "⌨️",
      "x": 120,
      "y": 250
    },
    {
      "id": "api",
      "label": "Grafana API",
      "sub": ":3000/api",
      "icon": "📊",
      "x": 420,
      "y": 250
    },
    {
      "id": "ds",
      "label": "Data source",
      "sub": "Prometheus",
      "icon": "🔥",
      "x": 780,
      "y": 80
    },
    {
      "id": "dash",
      "label": "Dashboard",
      "sub": "orders-svc",
      "icon": "🧾",
      "x": 780,
      "y": 250
    },
    {
      "id": "ann",
      "label": "Annotation",
      "sub": "deploy v1.5.0",
      "icon": "📍",
      "x": 780,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Automate",
      "steps": [
        {
          "from": "ci",
          "to": "api",
          "label": "Authorization: Bearer glsa_…",
          "note": "Service-account token, never an admin password.",
          "vars": {
            "Auth": "service account token"
          }
        },
        {
          "from": "api",
          "to": "ds",
          "label": "POST /api/datasources",
          "note": "Create Prometheus data source.",
          "vars": {
            "Data_source": "Prometheus added"
          }
        },
        {
          "from": "api",
          "to": "dash",
          "label": "POST /api/dashboards/db (overwrite)",
          "kind": "ok",
          "note": "Import dashboard JSON from Git.",
          "vars": {
            "Dashboard": "Orders API imported"
          }
        },
        {
          "from": "api",
          "to": "ann",
          "label": "POST /api/annotations",
          "kind": "ok",
          "note": "Mark each deploy on all graphs.",
          "vars": {
            "Annotation": "deploy v2.3 at 3 PM"
          }
        }
      ]
    }
  ]
};
