FLOWS["prometheus/spring-micrometer"] = {
  "title": "Spring Boot app → Micrometer → /actuator/prometheus → Grafana",
  "nodes": [
    {
      "id": "req",
      "label": "HTTP request",
      "sub": "POST /checkout",
      "icon": "🌐",
      "w": 160,
      "x": 110,
      "y": 120
    },
    {
      "id": "code",
      "label": "CheckoutService",
      "sub": "Timer + Counter",
      "icon": "☕",
      "w": 180,
      "x": 380,
      "y": 120
    },
    {
      "id": "mm",
      "label": "Micrometer",
      "sub": "PrometheusMeterRegistry",
      "icon": "📏",
      "w": 200,
      "x": 380,
      "y": 300
    },
    {
      "id": "jvm",
      "label": "Auto metrics",
      "sub": "JVM · Hikari · HTTP",
      "icon": "⚙️",
      "w": 170,
      "x": 110,
      "y": 300
    },
    {
      "id": "ep",
      "label": "/actuator/prometheus",
      "icon": "🚪",
      "w": 200,
      "x": 700,
      "y": 300
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "ServiceMonitor",
      "icon": "🔥",
      "x": 700,
      "y": 460
    },
    {
      "id": "graf",
      "label": "Grafana",
      "sub": "p95, RPS, errors",
      "icon": "📊",
      "x": 880,
      "y": 120,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Instrument",
      "steps": [
        {
          "from": "req",
          "to": "code",
          "label": "checkout()",
          "note": "Business code runs inside a Timer.",
          "vars": {
            "Request": "Ravi's checkout #48213"
          }
        },
        {
          "from": "code",
          "to": "mm",
          "label": "timer.record(); failures.increment()",
          "note": "Custom meters register with the registry.",
          "code": "Timer.builder(\"checkout_duration\")\n  .publishPercentileHistogram()\n  .register(registry);",
          "vars": {
            "checkout_time": "0.18s",
            "failures": "0"
          }
        },
        {
          "from": "jvm",
          "to": "mm",
          "label": "built-in binders",
          "note": "Actuator auto-registers JVM, HTTP server, datasource metrics.",
          "vars": {
            "Extra": "JVM heap, Hikari pool"
          }
        },
        {
          "from": "mm",
          "to": "ep",
          "label": "render text format",
          "note": "The registry exposes everything in Prometheus format.",
          "vars": {
            "Endpoint": "/actuator/prometheus"
          }
        },
        {
          "from": "prom",
          "to": "ep",
          "label": "scrape every 15s",
          "note": "Scrape every 15s"
        },
        {
          "from": "graf",
          "to": "prom",
          "label": "histogram_quantile(0.95, …)",
          "kind": "ok",
          "note": "Latency, throughput and error dashboards for the service.",
          "vars": {
            "p95_checkout": "0.4s"
          }
        }
      ]
    }
  ]
};
