FLOWS["linux/text-commands"] = {
  "title": "Compressing a week of old order-service logs in one command",
  "nodes": [
    {
      "id": "f",
      "label": "find",
      "sub": "*.log -mtime +7",
      "icon": "🔍",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "x",
      "label": "xargs -0",
      "sub": "build args",
      "icon": "📦",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "gz",
      "label": "gzip",
      "sub": "compress",
      "icon": "🗜️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Compress old logs",
      "steps": [
        {
          "from": "f",
          "to": "x",
          "label": "find -name \"*.log\" -mtime +7 -print0",
          "note": "find lists logs older than 7 days, safely separated even if names have spaces.",
          "vars": {
            "Files": "212",
            "Saved": "-"
          }
        },
        {
          "from": "x",
          "to": "gz",
          "label": "gzip in batches",
          "note": "xargs calls gzip a few times with many files instead of 212 times.",
          "kind": "ok",
          "vars": {
            "Saved": "18 GB"
          }
        }
      ]
    }
  ]
};
