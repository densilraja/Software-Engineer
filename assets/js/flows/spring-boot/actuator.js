FLOWS["spring-boot/actuator"] = {
  "title": "Probes, scraping and a readiness failure",
  "nodes": [
    {
      "id": "kubelet",
      "label": "Kubelet",
      "sub": "probes",
      "icon": "☸️",
      "x": 100,
      "y": 110
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "scrape 15 s",
      "icon": "🔥",
      "x": 100,
      "y": 380
    },
    {
      "id": "act",
      "label": "Actuator",
      "sub": "/actuator/*",
      "icon": "🩺",
      "x": 380,
      "y": 240
    },
    {
      "id": "health",
      "label": "Health indicators",
      "sub": "db · redis · disk",
      "icon": "❤️",
      "w": 180,
      "x": 640,
      "y": 90
    },
    {
      "id": "reg",
      "label": "MeterRegistry",
      "sub": "Micrometer",
      "icon": "📏",
      "w": 170,
      "x": 640,
      "y": 390
    },
    {
      "id": "db",
      "label": "PostgreSQL",
      "sub": "dependency",
      "icon": "🐘",
      "x": 880,
      "y": 90
    },
    {
      "id": "svc",
      "label": "Business code",
      "sub": "orders.placed++",
      "icon": "⚙️",
      "w": 170,
      "x": 880,
      "y": 390
    }
  ],
  "scenarios": [
    {
      "name": "Healthy",
      "steps": [
        {
          "from": "kubelet",
          "to": "act",
          "label": "GET /health/liveness",
          "note": "Only checks that the app itself is alive."
        },
        {
          "from": "act",
          "to": "kubelet",
          "label": "200 UP",
          "kind": "ok",
          "note": "No restart needed.",
          "vars": {
            "Liveness": "UP"
          }
        },
        {
          "from": "kubelet",
          "to": "act",
          "label": "GET /health/readiness",
          "note": "Can this pod take traffic?",
          "vars": {
            "Readiness": "checking"
          }
        },
        {
          "from": "act",
          "to": "health",
          "label": "check readiness group",
          "note": "Indicators in the readiness group run."
        },
        {
          "from": "health",
          "to": "db",
          "label": "SELECT 1",
          "kind": "ok",
          "note": "Database reachable.",
          "vars": {
            "Database": "reachable"
          }
        },
        {
          "from": "svc",
          "to": "reg",
          "label": "counter.increment()",
          "note": "Business code records custom metrics.",
          "vars": {
            "Orders_placed": "48213"
          }
        },
        {
          "from": "prom",
          "to": "act",
          "label": "GET /actuator/prometheus",
          "kind": "ok",
          "note": "Text exposition of all meters: http_server_requests_seconds, orders_placed_total…",
          "vars": {
            "Scraped": "every 15s"
          }
        }
      ]
    },
    {
      "name": "DB outage",
      "steps": [
        {
          "from": "health",
          "to": "db",
          "label": "SELECT 1 → timeout",
          "kind": "err",
          "note": "The database is unreachable.",
          "vars": {
            "Database": "timeout"
          }
        },
        {
          "from": "act",
          "to": "kubelet",
          "label": "readiness 503 DOWN",
          "kind": "warn",
          "note": "The pod is removed from the Service endpoints; no traffic routed to it.",
          "vars": {
            "Readiness": "DOWN (no new orders here)"
          }
        },
        {
          "from": "act",
          "to": "kubelet",
          "label": "liveness still 200",
          "kind": "ok",
          "note": "The pod isn't restarted pointlessly; it becomes ready again when the DB returns.",
          "vars": {
            "Restarted": "no"
          }
        }
      ]
    }
  ]
};
