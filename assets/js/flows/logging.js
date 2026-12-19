FLOWS["logging"] = {
  "title": "Ravi's checkout got slow: metrics, then trace, then logs",
  "nodes": [
    {
      "id": "app",
      "label": "Microservices",
      "sub": "OTel + Logback",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 155
    },
    {
      "id": "gr",
      "label": "Grafana",
      "sub": "unified UI",
      "icon": "📊",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 155
    },
    {
      "id": "pr",
      "label": "Prometheus",
      "sub": "metrics",
      "icon": "🔥",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 355
    },
    {
      "id": "es",
      "label": "ELK / Loki",
      "sub": "JSON logs",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    },
    {
      "id": "jg",
      "label": "Jaeger / Tempo",
      "sub": "traces",
      "icon": "🕸️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Incident triage",
      "steps": [
        {
          "from": "pr",
          "to": "gr",
          "label": "p95 spike!",
          "kind": "err",
          "note": "At 8:05 PM Prometheus fires: checkout p95 latency jumped from 0.4 s to 2.5 s while Ravi is paying for order #48213.",
          "vars": {
            "Alert": "checkout p95 2.5s"
          }
        },
        {
          "from": "gr",
          "to": "jg",
          "label": "open trace",
          "note": "Exemplar links straight to a slow distributed trace: payments took 2.1 s.",
          "vars": {
            "Trace": "order #48213, payment span 2.3s"
          }
        },
        {
          "from": "gr",
          "to": "es",
          "label": "filter traceId",
          "kind": "ok",
          "note": "JSON logs for that traceId reveal: 'DB connection pool exhausted'.",
          "vars": {
            "Log": "\"DB connection pool exhausted\""
          }
        }
      ]
    }
  ]
};
