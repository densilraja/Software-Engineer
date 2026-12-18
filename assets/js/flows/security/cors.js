FLOWS["security/cors"] = {
  "title": "CORS preflight OPTIONS",
  "nodes": [
    {
      "id": "b",
      "label": "Browser",
      "sub": "app.com",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 260
    },
    {
      "id": "api",
      "label": "API",
      "sub": "api.com",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Preflight + DELETE",
      "steps": [
        {
          "from": "b",
          "to": "api",
          "label": "OPTIONS /items/1",
          "note": "Browser asks permission before sending DELETE with Authorization."
        },
        {
          "from": "api",
          "to": "b",
          "label": "Allow-Origin: app.com",
          "kind": "ok",
          "note": "Server approves origin, method and headers."
        },
        {
          "from": "b",
          "to": "api",
          "label": "DELETE /items/1",
          "kind": "ok",
          "note": "Browser now sends the actual request."
        }
      ]
    }
  ]
};
