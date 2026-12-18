FLOWS["logging"] = {
  "title": "Debugging an incident across all three pillars",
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
          "note": "Prometheus alert fires: checkout p95 latency jumped to 2.5 s."
        },
        {
          "from": "gr",
          "to": "jg",
          "label": "open trace",
          "note": "Exemplar links straight to a slow distributed trace: payments took 2.1 s."
        },
        {
          "from": "gr",
          "to": "es",
          "label": "filter traceId",
          "kind": "ok",
          "note": "JSON logs for that traceId reveal: 'DB connection pool exhausted'."
        }
      ]
    }
  ]
};
