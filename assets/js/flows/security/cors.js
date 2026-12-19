FLOWS["security/cors"] = {
  "title": "The restaurant dashboard (another domain) calls the API",
  "nodes": [
    {
      "id": "b",
      "label": "Browser",
      "sub": "partner.foodapp.in",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 260
    },
    {
      "id": "api",
      "label": "api.foodapp.in",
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
      "name": "Preflight then DELETE",
      "steps": [
        {
          "from": "b",
          "to": "api",
          "label": "OPTIONS /dishes/9031",
          "note": "The restaurant owner deletes a dish. The browser first asks the API if partner.foodapp.in may send DELETE with a token.",
          "vars": {
            "Origin": "partner.foodapp.in",
            "Allowed": "?"
          }
        },
        {
          "from": "api",
          "to": "b",
          "label": "Allow-Origin: partner.foodapp.in",
          "note": "The API allows that origin, the DELETE method and the Authorization header.",
          "vars": {
            "Allowed": "yes"
          }
        },
        {
          "from": "b",
          "to": "api",
          "label": "DELETE /dishes/9031",
          "note": "Only now is the real request sent. A random site would be blocked by the browser.",
          "kind": "ok"
        }
      ]
    }
  ]
};
