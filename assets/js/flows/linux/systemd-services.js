FLOWS["linux/systemd-services"] = {
  "title": "systemd keeps order-service running",
  "nodes": [
    {
      "id": "sd",
      "label": "systemd",
      "sub": "PID 1",
      "icon": "🧠",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "app",
      "label": "order-service",
      "sub": "systemd unit",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "jr",
      "label": "journald",
      "sub": "journalctl",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Auto restart",
      "steps": [
        {
          "from": "sd",
          "to": "app",
          "label": "start as appuser",
          "note": "systemd starts the jar at boot as a non root user.",
          "vars": {
            "State": "active",
            "Restarts": "0"
          }
        },
        {
          "at": "app",
          "label": "crash (exit 1)",
          "note": "An out of memory error at 9 PM kills the process.",
          "kind": "err",
          "vars": {
            "State": "failed"
          }
        },
        {
          "from": "sd",
          "to": "app",
          "label": "restart after 5 s",
          "note": "Restart=on-failure brings it back; journalctl shows why it died.",
          "kind": "ok",
          "vars": {
            "State": "active",
            "Restarts": "1"
          }
        }
      ]
    }
  ]
};
