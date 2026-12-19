FLOWS["api-design/http-methods-status"] = {
  "title": "Status codes the food app API returns",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "request",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 260
    },
    {
      "id": "api",
      "label": "order API",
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
          "note": "A valid order.",
          "vars": {
            "Code": "-"
          }
        },
        {
          "from": "api",
          "to": "c",
          "label": "201 Created + Location",
          "note": "The new order exists at /orders/48213.",
          "kind": "ok",
          "vars": {
            "Code": "201"
          }
        }
      ]
    },
    {
      "name": "Rate limit (429)",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "30 refreshes in 5 s",
          "note": "The tracking screen is refreshing too often.",
          "vars": {
            "Code": "-"
          }
        },
        {
          "from": "api",
          "to": "c",
          "label": "429 + Retry-After: 10",
          "note": "The app waits 10 seconds before trying again.",
          "kind": "warn",
          "vars": {
            "Code": "429"
          }
        }
      ]
    }
  ]
};
