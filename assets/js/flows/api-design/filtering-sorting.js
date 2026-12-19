FLOWS["api-design/filtering-sorting"] = {
  "title": "Ravi's order history: delivered orders, newest first",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "order history",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "api",
      "label": "API",
      "sub": "allowlist check",
      "icon": "🛡️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "indexed scan",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Filter request",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "?status=DELIVERED&sort=-createdAt",
          "note": "Show only delivered orders, newest first.",
          "vars": {
            "Filter": "DELIVERED",
            "Sort": "-createdAt"
          }
        },
        {
          "at": "api",
          "label": "check allow list",
          "note": "Only approved, indexed fields can be filtered or sorted. sort=password would be rejected."
        },
        {
          "from": "api",
          "to": "db",
          "label": "SELECT ... ORDER BY created_at DESC",
          "note": "Uses the (user_id, status, created_at) index. 12 ms.",
          "kind": "ok",
          "vars": {
            "Rows": "37"
          }
        }
      ]
    }
  ]
};
