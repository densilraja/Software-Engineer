FLOWS["devops-setup/grafana"] = {
  "title": "Dashboard query",
  "nodes": [
    {
      "id": "user",
      "label": "You",
      "sub": "browser",
      "icon": "🧑",
      "x": 140,
      "y": 260
    },
    {
      "id": "graf",
      "label": "Grafana",
      "sub": ":3000",
      "icon": "📊",
      "x": 400,
      "y": 260
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": ":9090",
      "icon": "📈",
      "x": 660,
      "y": 260
    },
    {
      "id": "nodes",
      "label": "Servers",
      "sub": "exporters",
      "icon": "🖥️",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Open a dashboard",
      "steps": [
        {
          "from": "user",
          "to": "graf",
          "label": "open dashboard 1860",
          "note": "Each panel has a PromQL query.",
          "vars": {
            "Dashboard": "1860 Node Exporter"
          }
        },
        {
          "from": "graf",
          "to": "prom",
          "label": "run PromQL",
          "note": "Grafana sends the queries to the data source.",
          "vars": {
            "Queries": "sent"
          }
        },
        {
          "from": "prom",
          "to": "nodes",
          "label": "(already scraped)",
          "note": "Prometheus answers from data it scraped earlier."
        },
        {
          "from": "graf",
          "to": "user",
          "label": "charts",
          "note": "Results draw as graphs.",
          "kind": "ok",
          "code": "sudo systemctl enable --now grafana-server",
          "lang": "bash",
          "vars": {
            "CPU_web_1": "34%"
          }
        }
      ]
    }
  ]
};
