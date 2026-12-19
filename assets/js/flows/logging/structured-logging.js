FLOWS["logging/structured-logging"] = {
  "title": "SLF4J + MDC + JSON encoder",
  "nodes": [
    {
      "id": "f",
      "label": "Filter",
      "sub": "MDC.put(traceId)",
      "icon": "🔀",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "s",
      "label": "Service",
      "sub": "log.info(...)",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "lb",
      "label": "Logback",
      "sub": "JSON encoder",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "out",
      "label": "stdout",
      "sub": "collected JSON",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Emit JSON",
      "steps": [
        {
          "from": "f",
          "to": "s",
          "label": "bind MDC",
          "note": "Filter attaches traceId to the current thread's MDC.",
          "vars": {
            "MDC": "traceId 4bf9, orderId 48213"
          }
        },
        {
          "from": "s",
          "to": "lb",
          "label": "log event",
          "note": "Service logs once without manually passing traceId everywhere.",
          "vars": {
            "Log": "\"payment started\""
          }
        },
        {
          "from": "lb",
          "to": "out",
          "label": "{\"traceId\":...}",
          "kind": "ok",
          "note": "Logback outputs single-line JSON; filter calls MDC.clear() on exit.",
          "vars": {
            "Output": "{\"traceId\":\"4bf9\",\"orderId\":\"48213\"}"
          }
        }
      ]
    }
  ]
};
