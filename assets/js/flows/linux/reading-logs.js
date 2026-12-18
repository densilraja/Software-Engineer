FLOWS["linux/reading-logs"] = {
  "title": "Log lifecycle with logrotate",
  "nodes": [
    {
      "id": "app",
      "label": "App",
      "sub": "writes stdout",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "lg",
      "label": "app.log",
      "sub": "active file",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "rot",
      "label": "logrotate",
      "sub": "daily gzip",
      "icon": "🗜️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "gz",
      "label": "app.log.1.gz",
      "sub": "retain 14d",
      "icon": "📦",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Rotate & keep",
      "steps": [
        {
          "from": "app",
          "to": "lg",
          "label": "append lines",
          "note": "Application writes structured logs."
        },
        {
          "from": "lg",
          "to": "rot",
          "label": "midnight",
          "note": "Logrotate renames and compresses yesterday's log."
        },
        {
          "from": "rot",
          "to": "gz",
          "label": "prune > 14d",
          "kind": "ok",
          "note": "Disk stays bounded; search archives with zgrep."
        }
      ]
    }
  ]
};
