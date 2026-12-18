FLOWS["api-design/versioning"] = {
  "title": "Routing v1 and v2 during migration",
  "nodes": [
    {
      "id": "c1",
      "label": "Old App",
      "sub": "/v1/orders",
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
      "label": "New App",
      "sub": "/v2/orders",
      "icon": "💻",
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
      "name": "Parallel versions",
      "steps": [
        {
          "from": "c1",
          "to": "gw",
          "label": "GET /v1/orders",
          "note": "Legacy mobile client still calls v1."
        },
        {
          "from": "gw",
          "to": "v1",
          "label": "serve + Sunset",
          "kind": "warn",
          "note": "V1 works while warning about deprecation."
        },
        {
          "from": "c2",
          "to": "v2",
          "label": "GET /v2/orders",
          "kind": "ok",
          "note": "Updated clients use the new contract."
        }
      ]
    }
  ]
};
