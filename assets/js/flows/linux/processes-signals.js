FLOWS["linux/processes-signals"] = {
  "title": "Graceful shutdown: SIGTERM vs SIGKILL",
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
      "label": "Java App",
      "sub": "shutdown hook",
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
          "label": "SIGTERM (15)",
          "note": "App stops accepting new traffic and drains in-flight requests."
        },
        {
          "at": "app",
          "label": "exit 0",
          "kind": "ok",
          "note": "Closes DB pool and exits cleanly."
        },
        {
          "from": "k",
          "to": "app",
          "label": "SIGKILL if hung",
          "kind": "err",
          "note": "Only if unresponsive after grace period does the kernel terminate it."
        }
      ]
    }
  ]
};
