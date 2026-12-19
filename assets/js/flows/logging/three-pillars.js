FLOWS["logging/three-pillars"] = {
  "title": "Three telemetry streams",
  "nodes": [
    {
      "id": "svc",
      "label": "Order Service",
      "sub": "1 request",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "m",
      "label": "Metric",
      "sub": "http_dur +1",
      "icon": "📈",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 355
    },
    {
      "id": "t",
      "label": "Trace Span",
      "sub": "id=4bf9 120ms",
      "icon": "🔗",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    },
    {
      "id": "l",
      "label": "Log Line",
      "sub": "JSON + traceId",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Emit all 3",
      "steps": [
        {
          "from": "svc",
          "to": [
            "m",
            "t",
            "l"
          ],
          "label": "correlate traceId",
          "kind": "ok",
          "note": "One HTTP request emits a metric increment, a span, and structured logs sharing traceId.",
          "vars": {
            "Metric": "checkouts +1",
            "Span": "checkout 0.18s",
            "Log": "order 48213 placed"
          }
        }
      ]
    }
  ]
};
