FLOWS["linux/reading-logs"] = {
  "title": "Keeping order-service logs from filling the disk",
  "nodes": [
    {
      "id": "app",
      "label": "order-service",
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
      "name": "Rotate and keep 14 days",
      "steps": [
        {
          "from": "app",
          "to": "lg",
          "label": "append lines",
          "note": "The app writes about 2 GB of logs a day on a busy weekend.",
          "vars": {
            "Disk_used": "61%"
          }
        },
        {
          "from": "lg",
          "to": "rot",
          "label": "midnight rotate",
          "note": "logrotate renames and compresses yesterday's log to about 200 MB.",
          "vars": {
            "Disk_used": "48%"
          }
        },
        {
          "from": "rot",
          "to": "gz",
          "label": "delete older than 14 days",
          "note": "Disk use stays flat. Search old days with zgrep.",
          "kind": "ok"
        }
      ]
    }
  ]
};
