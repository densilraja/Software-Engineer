FLOWS["linux/text-commands"] = {
  "title": "find + xargs batch operation",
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
          "label": "null-separated paths",
          "note": "Find emits matching paths safely separated by NUL."
        },
        {
          "from": "x",
          "to": "gz",
          "label": "gzip f1 f2 f3",
          "kind": "ok",
          "note": "Xargs invokes gzip once per batch instead of once per file."
        }
      ]
    }
  ]
};
