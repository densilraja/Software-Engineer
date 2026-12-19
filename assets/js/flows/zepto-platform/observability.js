FLOWS["zepto-platform/observability"] = {
  "title": "From a log line to a Grafana alert",
  "nodes": [
    {
      "id": "api",
      "label": "Backend",
      "sub": "traceId in MDC",
      "icon": "🍃",
      "x": 120,
      "y": 260
    },
    {
      "id": "logs",
      "label": "Logs",
      "sub": "ECS JSON",
      "icon": "📜",
      "x": 380,
      "y": 100
    },
    {
      "id": "act",
      "label": "/actuator/prometheus",
      "sub": ":8081",
      "icon": "📏",
      "x": 380,
      "y": 400,
      "w": 180
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "scrape 15s",
      "icon": "📈",
      "x": 640,
      "y": 400
    },
    {
      "id": "graf",
      "label": "Grafana",
      "sub": "dashboard",
      "icon": "📊",
      "x": 880,
      "y": 400
    },
    {
      "id": "dev",
      "label": "On-call dev",
      "sub": "searches traceId",
      "icon": "🧑‍💻",
      "x": 880,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "Payment failures spike",
      "steps": [
        {
          "at": "api",
          "label": "payments.failed++",
          "note": "Every failed verification increments a counter and logs a warning with the trace id.",
          "kind": "warn"
        },
        {
          "from": "api",
          "to": "logs",
          "label": "{\"traceId\":\"8f2c...\"}",
          "note": "The log line is JSON with traceId and userId."
        },
        {
          "from": "api",
          "to": "act",
          "label": "expose counters",
          "note": "Micrometer keeps the counter in memory and exposes it on the management port."
        },
        {
          "from": "prom",
          "to": "act",
          "label": "scrape",
          "note": "Prometheus pulls the numbers every 15 seconds."
        },
        {
          "from": "prom",
          "to": "graf",
          "label": "query",
          "note": "The \"Payments Failed\" panel jumps.",
          "kind": "err"
        },
        {
          "from": "dev",
          "to": "logs",
          "label": "search traceId",
          "note": "The developer filters logs by a trace id from a failed request and sees Razorpay returning 502.",
          "kind": "ok"
        }
      ]
    }
  ]
};
