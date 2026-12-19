FLOWS["logging/distributed-tracing"] = {
  "title": "Propagating traceparent across services",
  "nodes": [
    {
      "id": "gw",
      "label": "Gateway",
      "sub": "span A (root)",
      "icon": "🔀",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "ord",
      "label": "Orders",
      "sub": "span B (parent A)",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "pay",
      "label": "Payments",
      "sub": "span C (parent B)",
      "icon": "💳",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "jg",
      "label": "Jaeger / Tempo",
      "sub": "waterfall UI",
      "icon": "📊",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Trace waterfall",
      "steps": [
        {
          "from": "gw",
          "to": "ord",
          "label": "traceparent: 4bf9",
          "note": "Gateway starts trace 4bf9 and forwards the header.",
          "vars": {
            "Trace": "4bf9 (Ravi's checkout)"
          }
        },
        {
          "from": "ord",
          "to": "pay",
          "label": "traceparent: 4bf9",
          "note": "Orders creates child span B and calls Payments (span C).",
          "vars": {
            "Spans": "gateway, orders, payments"
          }
        },
        {
          "from": "pay",
          "to": "jg",
          "label": "export spans",
          "kind": "ok",
          "note": "All 3 spans assemble into a single latency waterfall.",
          "vars": {
            "Total": "2.4s, payments 2.1s"
          }
        }
      ]
    }
  ]
};
