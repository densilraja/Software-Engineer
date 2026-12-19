FLOWS["testing/unit-integration-e2e"] = {
  "title": "Comparing test boundaries",
  "nodes": [
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "Java class",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 155
    },
    {
      "id": "mock",
      "label": "Mock Repo",
      "sub": "in-memory stub",
      "icon": "🎭",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 155
    },
    {
      "id": "api",
      "label": "REST API",
      "sub": "HTTP + JSON",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 355
    },
    {
      "id": "db",
      "label": "Postgres",
      "sub": "real container",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Unit scope",
      "steps": [
        {
          "from": "svc",
          "to": "mock",
          "label": "stubbed call",
          "kind": "ok",
          "note": "Only OrderService executes; the repository is mocked.",
          "vars": {
            "Real_parts": "OrderService only"
          }
        }
      ]
    },
    {
      "name": "Integration scope",
      "steps": [
        {
          "from": "api",
          "to": "db",
          "label": "real SQL",
          "kind": "ok",
          "note": "HTTP deserialization, service logic, JPA and Postgres all run together.",
          "vars": {
            "Real_parts": "HTTP, service, JPA, database"
          }
        }
      ]
    }
  ]
};
