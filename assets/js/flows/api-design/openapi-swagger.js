FLOWS["api-design/openapi-swagger"] = {
  "title": "Contract-first OpenAPI workflow",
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
      "label": "Java Server",
      "sub": "interfaces",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "fe",
      "label": "TS Client",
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
          "label": "review & merge",
          "note": "Both teams approve the YAML spec first."
        },
        {
          "from": "gen",
          "to": [
            "be",
            "fe"
          ],
          "label": "generate code",
          "kind": "ok",
          "note": "Server stubs and typed frontend client stay 100% in sync."
        }
      ]
    }
  ]
};
