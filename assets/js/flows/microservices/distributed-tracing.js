FLOWS["microservices/distributed-tracing"] = {
  "title": "Why did checkout take 2 seconds? Following one trace",
  "nodes": [
    {
      "id": "user",
      "label": "Ravi's app",
      "sub": "Pay",
      "icon": "📱",
      "x": 110,
      "y": 260
    },
    {
      "id": "gw",
      "label": "Gateway",
      "sub": "starts trace",
      "icon": "🚪",
      "x": 320,
      "y": 260
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "orders",
      "icon": "🧾",
      "x": 530,
      "y": 120
    },
    {
      "id": "pay",
      "label": "payment-service",
      "sub": "bank call",
      "icon": "💳",
      "x": 530,
      "y": 400
    },
    {
      "id": "db",
      "label": "orders DB",
      "sub": "MySQL",
      "icon": "🗄️",
      "x": 760,
      "y": 120
    },
    {
      "id": "collector",
      "label": "OTel Collector",
      "sub": "gathers spans",
      "icon": "📡",
      "x": 760,
      "y": 400
    },
    {
      "id": "tempo",
      "label": "Tempo / Jaeger",
      "sub": "trace view",
      "icon": "🔎",
      "x": 910,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "One request, one trace id",
      "steps": [
        {
          "from": "user",
          "to": "gw",
          "label": "POST /checkout",
          "note": "Ravi complains checkout feels slow.",
          "vars": {
            "Trace": "4bf92f",
            "Time_so_far": "0 ms"
          }
        },
        {
          "at": "gw",
          "label": "new trace 4bf92f",
          "note": "The gateway starts a trace and the first span."
        },
        {
          "from": "gw",
          "to": "order",
          "label": "traceparent header",
          "note": "The trace id travels in an HTTP header to every service."
        },
        {
          "from": "order",
          "to": "db",
          "label": "span: SELECT cart 12 ms",
          "note": "The database call is recorded as a child span.",
          "vars": {
            "Time_so_far": "12 ms"
          }
        },
        {
          "from": "order",
          "to": "pay",
          "label": "same trace, new span",
          "note": "payment-service continues the same trace."
        },
        {
          "at": "pay",
          "label": "span: bank API 1,610 ms",
          "note": "The bank call is slow tonight.",
          "kind": "warn",
          "vars": {
            "Time_so_far": "1,650 ms"
          }
        }
      ]
    },
    {
      "name": "Find the slow part",
      "steps": [
        {
          "from": "order",
          "to": "collector",
          "label": "export spans",
          "note": "Every service sends its spans in the background."
        },
        {
          "from": "pay",
          "to": "collector",
          "label": "export spans",
          "note": "Including the slow one."
        },
        {
          "from": "collector",
          "to": "tempo",
          "label": "join by trace id 4bf92f",
          "note": "All spans of Ravi's request are put together."
        },
        {
          "at": "tempo",
          "label": "bank call = 80% of the 2 s",
          "note": "The waterfall shows the answer in one look: talk to the payment provider, not the database team.",
          "kind": "ok",
          "vars": {
            "Answer": "bank API is slow"
          }
        }
      ]
    }
  ]
};
