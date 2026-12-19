FLOWS["grafana/tempo-traces"] = {
  "title": "From latency spike to slow span: metrics → trace → logs",
  "nodes": [
    {
      "id": "gw",
      "label": "Gateway",
      "sub": "root span",
      "icon": "🚪",
      "x": 110,
      "y": 90
    },
    {
      "id": "ord",
      "label": "orders",
      "sub": "span 40ms",
      "icon": "☕",
      "x": 110,
      "y": 250
    },
    {
      "id": "pay",
      "label": "payments",
      "sub": "span 1.9s",
      "icon": "💳",
      "x": 110,
      "y": 410
    },
    {
      "id": "otel",
      "label": "OTel Collector",
      "sub": "OTLP · tail sampling",
      "icon": "📡",
      "w": 180,
      "x": 400,
      "y": 250
    },
    {
      "id": "tempo",
      "label": "Tempo",
      "sub": "S3, by traceId",
      "icon": "🧵",
      "x": 680,
      "y": 250
    },
    {
      "id": "metric",
      "label": "p99 panel",
      "sub": "exemplar dot",
      "icon": "📈",
      "x": 680,
      "y": 80
    },
    {
      "id": "logs",
      "label": "Loki",
      "sub": "{app=payments} traceId",
      "icon": "📜",
      "w": 180,
      "x": 680,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Collect",
      "steps": [
        {
          "from": "gw",
          "to": "ord",
          "label": "traceparent: 00-abc…",
          "note": "Context propagates through headers.",
          "vars": {
            "Trace": "abc (Ravi's checkout)"
          }
        },
        {
          "from": "ord",
          "to": "pay",
          "label": "same traceId abc",
          "note": "Each service adds child spans.",
          "vars": {
            "Spans": "gateway, orders, payments"
          }
        },
        {
          "from": "pay",
          "to": "otel",
          "label": "export spans (OTLP)",
          "note": "Export spans (OTLP)"
        },
        {
          "from": "otel",
          "to": "tempo",
          "label": "errors + slow",
          "kind": "ok",
          "note": "Tail sampling keeps the interesting ones.",
          "vars": {
            "Kept": "slow and failed traces"
          }
        }
      ]
    },
    {
      "name": "Investigate",
      "steps": [
        {
          "at": "metric",
          "label": "p99 jumps to 2s",
          "kind": "warn",
          "note": "A latency spike on the dashboard.",
          "vars": {
            "p99_checkout": "2s"
          }
        },
        {
          "from": "metric",
          "to": "tempo",
          "label": "click exemplar → trace abc",
          "note": "Exemplars attach trace IDs to metric samples.",
          "vars": {
            "Trace": "abc"
          }
        },
        {
          "at": "tempo",
          "label": "payments span = 1.9s",
          "kind": "err",
          "note": "The waterfall shows where time went.",
          "vars": {
            "Slow_span": "payments 1.9s"
          }
        },
        {
          "from": "tempo",
          "to": "logs",
          "label": "logs for traceId abc",
          "kind": "ok",
          "note": "'Connection pool exhausted', root cause in three clicks.",
          "vars": {
            "Root_cause": "connection pool exhausted"
          }
        }
      ]
    }
  ]
};
