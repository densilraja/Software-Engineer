FLOWS["microservices/distributed-tracing"] = {
  "title": "A trace id propagating through services to the tracing backend",
  "nodes": [
    {
      "id": "user",
      "label": "Browser",
      "sub": "POST /checkout",
      "icon": "🧑",
      "x": 90,
      "y": 250
    },
    {
      "id": "gw",
      "label": "Gateway",
      "sub": "starts trace 4bf9…",
      "icon": "🚪",
      "w": 170,
      "x": 310,
      "y": 250
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "span: POST /orders",
      "icon": "🛒",
      "w": 190,
      "x": 560,
      "y": 120
    },
    {
      "id": "pay",
      "label": "payment-service",
      "sub": "span: /charge 610 ms",
      "icon": "💳",
      "w": 200,
      "x": 820,
      "y": 120
    },
    {
      "id": "db",
      "label": "PostgreSQL",
      "sub": "span: SELECT",
      "icon": "🐘",
      "w": 160,
      "x": 560,
      "y": 330
    },
    {
      "id": "collector",
      "label": "OTel Collector",
      "sub": "batch + sample",
      "icon": "🧲",
      "w": 170,
      "x": 820,
      "y": 330
    },
    {
      "id": "tempo",
      "label": "Tempo / Jaeger",
      "sub": "waterfall UI",
      "icon": "🔭",
      "w": 170,
      "x": 560,
      "y": 465
    }
  ],
  "scenarios": [
    {
      "name": "Propagate",
      "steps": [
        {
          "from": "user",
          "to": "gw",
          "label": "request",
          "note": "No trace context yet."
        },
        {
          "at": "gw",
          "label": "new trace id 4bf9…, root span",
          "note": "The first instrumented hop starts the trace."
        },
        {
          "from": "gw",
          "to": "order",
          "label": "traceparent: 00-4bf9…-a1-01",
          "note": "Context is injected into the HTTP header."
        },
        {
          "from": "order",
          "to": "db",
          "label": "child span: SELECT customer",
          "note": "JDBC instrumentation records the query (12 ms)."
        },
        {
          "from": "order",
          "to": "pay",
          "label": "traceparent: 00-4bf9…-b7-01",
          "note": "Same trace id, new parent span id."
        },
        {
          "at": "pay",
          "label": "span 610 ms (bank API slow)",
          "kind": "warn",
          "note": "Each service records its own spans."
        }
      ]
    },
    {
      "name": "Analyse",
      "steps": [
        {
          "from": "order",
          "to": "collector",
          "label": "export spans (OTLP)",
          "note": "Spans are exported asynchronously in batches."
        },
        {
          "from": "pay",
          "to": "collector",
          "label": "export spans",
          "note": "From every service."
        },
        {
          "from": "collector",
          "to": "tempo",
          "label": "store trace 4bf9…",
          "note": "Spans are joined by trace id."
        },
        {
          "at": "tempo",
          "label": "waterfall: payment is 75% of latency",
          "kind": "ok",
          "note": "Click from a log line's traceId straight to this view."
        }
      ]
    }
  ]
};
