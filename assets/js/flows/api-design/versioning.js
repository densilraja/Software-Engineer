FLOWS["api-design/versioning"] = {
  "title": "Moving the order API from v1 to v2 without breaking old apps",
  "nodes": [
    {
      "id": "c1",
      "label": "Old app 5.2",
      "sub": "v1",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "gw",
      "label": "Gateway",
      "sub": "path router",
      "icon": "🔀",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "v1",
      "label": "v1 Handler",
      "sub": "Sunset header",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "c2",
      "label": "New app 6.0",
      "sub": "v2",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 355
    },
    {
      "id": "v2",
      "label": "v2 Handler",
      "sub": "current",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Both versions at once",
      "steps": [
        {
          "from": "c1",
          "to": "gw",
          "label": "GET /v1/orders",
          "note": "30 percent of users have not updated yet.",
          "vars": {
            "v1_traffic": "30%"
          }
        },
        {
          "from": "gw",
          "to": "v1",
          "label": "serve + Sunset header",
          "note": "v1 still works and says it ends on 1 March."
        },
        {
          "from": "c2",
          "to": "v2",
          "label": "GET /v2/orders",
          "note": "The new app uses v2, where amount is in paise instead of rupees.",
          "kind": "ok"
        }
      ]
    }
  ]
};
