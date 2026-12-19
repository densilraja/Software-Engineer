FLOWS["prometheus"] = {
  "title": "Watching the food app's order-service during the 8 PM dinner rush",
  "nodes": [
    {
      "id": "app",
      "label": "Spring Boot app",
      "sub": "/actuator/prometheus",
      "icon": "☕",
      "w": 175,
      "x": 120,
      "y": 90
    },
    {
      "id": "node",
      "label": "node_exporter",
      "sub": ":9100/metrics",
      "icon": "🖥️",
      "w": 160,
      "x": 120,
      "y": 260
    },
    {
      "id": "batch",
      "label": "Batch job",
      "sub": "short-lived",
      "icon": "⏲️",
      "x": 120,
      "y": 430
    },
    {
      "id": "push",
      "label": "Pushgateway",
      "sub": "for batch jobs",
      "icon": "📮",
      "x": 360,
      "y": 430
    },
    {
      "id": "sd",
      "label": "Service discovery",
      "sub": "Kubernetes / EC2",
      "icon": "🧭",
      "w": 170,
      "x": 400,
      "y": 70
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "scraper + TSDB",
      "icon": "🔥",
      "w": 160,
      "x": 500,
      "y": 260
    },
    {
      "id": "rules",
      "label": "Alert rules",
      "sub": "for: 5m",
      "icon": "📏",
      "x": 760,
      "y": 120
    },
    {
      "id": "am",
      "label": "Alertmanager",
      "sub": "group · route · silence",
      "icon": "🚨",
      "w": 180,
      "x": 760,
      "y": 300
    },
    {
      "id": "slack",
      "label": "Slack / PagerDuty",
      "icon": "📣",
      "w": 165,
      "x": 900,
      "y": 450
    },
    {
      "id": "grafana",
      "label": "Grafana",
      "sub": "PromQL queries",
      "icon": "📊",
      "x": 620,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Scrape & query",
      "steps": [
        {
          "from": "sd",
          "to": "prom",
          "label": "targets list",
          "note": "Prometheus discovers what to scrape (pods with annotations, EC2 tags, static configs).",
          "vars": {
            "Targets": "3 order-service pods"
          }
        },
        {
          "from": "prom",
          "to": "app",
          "label": "GET /metrics",
          "note": "Pull model: every scrape_interval (15 s) Prometheus HTTP-GETs each target."
        },
        {
          "from": "app",
          "to": "prom",
          "label": "http_server_requests_seconds_count{uri=\"/orders\"} 1027",
          "note": "Each pod reports how many orders it has handled so far, for example 1027 since it started at noon.",
          "vars": {
            "Orders_counter": "1027"
          }
        },
        {
          "from": "prom",
          "to": "node",
          "label": "GET /metrics",
          "note": "Exporters translate systems (Linux, MySQL, Redis) into Prometheus metrics."
        },
        {
          "from": "node",
          "to": "prom",
          "label": "node_cpu_seconds_total …",
          "note": "Counters only go up; Prometheus computes rates at query time.",
          "vars": {
            "Node_CPU": "62%"
          }
        },
        {
          "from": "batch",
          "to": "push",
          "label": "push on finish",
          "note": "Jobs that finish before a scrape push to the Pushgateway, which is then scraped.",
          "vars": {
            "Job": "nightly payout report"
          }
        },
        {
          "from": "prom",
          "to": "push",
          "label": "GET /metrics",
          "note": "Use it only for batch jobs, not as a general push pipeline."
        },
        {
          "at": "prom",
          "label": "store in TSDB",
          "note": "Each unique name + label set is a time series.",
          "vars": {
            "Series_stored": "4,800"
          }
        },
        {
          "from": "grafana",
          "to": "prom",
          "label": "rate(http_requests_total[5m])",
          "note": "PromQL query from a dashboard panel.",
          "vars": {
            "Query": "orders per second"
          }
        },
        {
          "from": "prom",
          "to": "grafana",
          "label": "time series",
          "kind": "ok",
          "note": "Results are drawn as graphs.",
          "vars": {
            "Orders_per_sec": "38"
          }
        }
      ]
    },
    {
      "name": "Alerting",
      "steps": [
        {
          "from": "rules",
          "to": "prom",
          "label": "error ratio > 5% for 5m",
          "note": "The payment partner starts timing out at 8:05 PM. 7 out of every 100 checkouts fail, above the 5% rule.",
          "vars": {
            "Error_ratio": "7% (limit 5%)"
          }
        },
        {
          "at": "prom",
          "label": "PENDING",
          "kind": "warn",
          "note": "The condition became true; it must stay true for the 'for' duration to avoid flapping.",
          "vars": {
            "Alert": "PENDING"
          }
        },
        {
          "at": "prom",
          "label": "FIRING",
          "kind": "err",
          "note": "Five minutes later it's still true.",
          "vars": {
            "Alert": "FIRING at 8:10 PM"
          }
        },
        {
          "from": "prom",
          "to": "am",
          "label": "alert",
          "kind": "err",
          "note": "Prometheus only sends alerts."
        },
        {
          "at": "am",
          "label": "dedupe · group · inhibit",
          "note": "Grouping turns 50 pod alerts into one notification; inhibition hides symptoms when the root cause (node down) is already alerting.",
          "vars": {
            "Notifications": "1 (not 50)"
          }
        },
        {
          "from": "am",
          "to": "slack",
          "label": "page on-call",
          "kind": "err",
          "note": "Routed by labels (team=payments, severity=critical).",
          "vars": {
            "Paged": "payments on-call"
          }
        }
      ]
    }
  ]
};
