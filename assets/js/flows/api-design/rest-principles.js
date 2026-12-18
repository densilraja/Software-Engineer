FLOWS["api-design/rest-principles"] = {
  "title": "Mapping CRUD to REST URIs",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "HTTP verbs",
      "icon": "💻",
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
      "label": "/v1/orders/42",
      "sub": "single resource",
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
          "kind": "ok",
          "note": "Creates order 42 and returns 201 Created."
        },
        {
          "from": "c",
          "to": "i",
          "label": "GET (read)",
          "note": "Fetches order 42 safely without side effects."
        },
        {
          "from": "c",
          "to": "i",
          "label": "PATCH (update)",
          "note": "Updates just the shipping address."
        },
        {
          "from": "c",
          "to": "i",
          "label": "DELETE (remove)",
          "kind": "ok",
          "note": "Deletes order 42 and returns 204 No Content."
        }
      ]
    }
  ]
};
