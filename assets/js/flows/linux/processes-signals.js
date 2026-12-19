FLOWS["linux/processes-signals"] = {
  "title": "Stopping order-service without breaking orders in progress",
  "nodes": [
    {
      "id": "op",
      "label": "Operator",
      "sub": "kill <pid>",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "app",
      "label": "order-service",
      "sub": "java PID 4211",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "k",
      "label": "Kernel",
      "sub": "SIGKILL (9)",
      "icon": "🧠",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Stop cleanly",
      "steps": [
        {
          "from": "op",
          "to": "app",
          "label": "kill -15 (SIGTERM)",
          "note": "The app stops taking new requests and finishes the 9 orders being placed.",
          "vars": {
            "In_flight": "9",
            "State": "draining"
          }
        },
        {
          "at": "app",
          "label": "exit 0",
          "note": "It closes the database pool and exits cleanly.",
          "kind": "ok",
          "vars": {
            "In_flight": "0",
            "State": "stopped"
          }
        },
        {
          "from": "k",
          "to": "app",
          "label": "kill -9 only if stuck",
          "note": "SIGKILL is the last resort after the grace period. Any orders still in progress would fail.",
          "kind": "warn"
        }
      ]
    }
  ]
};
