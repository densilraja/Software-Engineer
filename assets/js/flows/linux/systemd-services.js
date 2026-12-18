FLOWS["linux/systemd-services"] = {
  "title": "systemd supervising a service",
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
      "label": "orders.service",
      "sub": "Restart=on-failure",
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
      "name": "Auto-restart",
      "steps": [
        {
          "from": "sd",
          "to": "app",
          "label": "start",
          "kind": "ok",
          "note": "systemd launches the app as appuser."
        },
        {
          "at": "app",
          "label": "crash (exit 1)",
          "kind": "err",
          "note": "Process crashes unexpectedly."
        },
        {
          "from": "sd",
          "to": "app",
          "label": "restart after 5s",
          "kind": "ok",
          "note": "systemd restarts it automatically and logs stdout to journald."
        }
      ]
    }
  ]
};
