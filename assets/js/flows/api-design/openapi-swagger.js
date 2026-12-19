FLOWS["api-design/openapi-swagger"] = {
  "title": "Backend and app teams agree on the order API first",
  "nodes": [
    {
      "id": "spec",
      "label": "openapi.yaml",
      "sub": "single truth",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "gen",
      "label": "Generator",
      "sub": "OpenAPI Gen",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "be",
      "label": "Spring Boot server",
      "sub": "interfaces",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "fe",
      "label": "React / mobile client",
      "sub": "typed SDK",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Generate both sides",
      "steps": [
        {
          "from": "spec",
          "to": "gen",
          "label": "review and merge openapi.yaml",
          "note": "Both teams review the contract for /orders before any code.",
          "vars": {
            "Contract": "v1.4 approved"
          }
        },
        {
          "from": "gen",
          "to": [
            "be",
            "fe"
          ],
          "label": "generate code",
          "note": "Server interfaces and a typed client are generated, so a renamed field breaks the build, not production.",
          "kind": "ok"
        }
      ]
    }
  ]
};
