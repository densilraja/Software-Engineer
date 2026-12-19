FLOWS["api-design/rest-principles"] = {
  "title": "Order #48213 through its REST lifecycle",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "HTTP verbs",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "r",
      "label": "/v1/orders",
      "sub": "collection",
      "icon": "📚",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "i",
      "label": "/v1/orders/48213",
      "sub": "one order",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Resource lifecycle",
      "steps": [
        {
          "from": "c",
          "to": "r",
          "label": "POST (create)",
          "note": "Creates order 48213, returns 201 Created.",
          "vars": {
            "Order": "#48213",
            "State": "created"
          }
        },
        {
          "from": "c",
          "to": "i",
          "label": "GET (read)",
          "note": "Reads it, no side effects. Safe to retry and cache."
        },
        {
          "from": "c",
          "to": "i",
          "label": "PATCH (update)",
          "note": "Ravi fixes his flat number in the address.",
          "vars": {
            "State": "address updated"
          }
        },
        {
          "from": "c",
          "to": "i",
          "label": "DELETE (cancel)",
          "note": "He cancels before the restaurant accepts. 204 No Content.",
          "kind": "ok",
          "vars": {
            "State": "cancelled"
          }
        }
      ]
    }
  ]
};
