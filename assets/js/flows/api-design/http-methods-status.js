FLOWS["api-design/http-methods-status"] = {
  "title": "Choosing HTTP status codes",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "request",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 260
    },
    {
      "id": "api",
      "label": "API",
      "sub": "dispatcher",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Success (201)",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "POST /orders",
          "note": "Valid payload."
        },
        {
          "from": "api",
          "to": "c",
          "label": "201 Created",
          "kind": "ok",
          "note": "Includes Location header."
        }
      ]
    },
    {
      "name": "Rate limit (429)",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "burst GET",
          "note": "Too many calls."
        },
        {
          "from": "api",
          "to": "c",
          "label": "429 + Retry-After",
          "kind": "err",
          "note": "Client backs off before retrying."
        }
      ]
    }
  ]
};
