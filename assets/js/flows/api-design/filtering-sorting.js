FLOWS["api-design/filtering-sorting"] = {
  "title": "Validated filter & sort",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "query params",
      "icon": "💻",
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
          "label": "?status=PAID&sort=-date",
          "note": "Client asks for paid orders newest first."
        },
        {
          "at": "api",
          "label": "validate allowlist",
          "kind": "ok",
          "note": "Only indexed, approved columns are permitted."
        },
        {
          "from": "api",
          "to": "db",
          "label": "SELECT ... ORDER BY",
          "kind": "ok",
          "note": "Fast index-backed query executes safely."
        }
      ]
    }
  ]
};
