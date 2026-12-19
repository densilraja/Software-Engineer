FLOWS["logging/actuator-micrometer"] = {
  "title": "Actuator → Prometheus → Grafana",
  "nodes": [
    {
      "id": "sb",
      "label": "Spring Boot",
      "sub": "/actuator/prometheus",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "pr",
      "label": "Prometheus",
      "sub": "scrapes every 15s",
      "icon": "🔥",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "gr",
      "label": "Grafana",
      "sub": "dashboards",
      "icon": "📊",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Pull metrics",
      "steps": [
        {
          "from": "pr",
          "to": "sb",
          "label": "GET /prometheus",
          "note": "Prometheus pulls JVM, HikariCP and HTTP metrics every 15s.",
          "vars": {
            "Scraped": "JVM, Hikari, HTTP"
          }
        },
        {
          "from": "sb",
          "to": "pr",
          "label": "text exposition",
          "kind": "ok",
          "note": "Micrometer formats counters, gauges and timers.",
          "vars": {
            "Checkouts_total": "48213"
          }
        },
        {
          "from": "pr",
          "to": "gr",
          "label": "PromQL query",
          "kind": "ok",
          "note": "Grafana visualizes RED metrics and error budgets.",
          "vars": {
            "Panel": "checkouts per minute"
          }
        }
      ]
    }
  ]
};
