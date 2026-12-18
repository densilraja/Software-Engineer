FLOWS["api-design/graphql"] = {
  "title": "GraphQL query + DataLoader",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "POST /graphql",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "gql",
      "label": "Resolvers",
      "sub": "parse + validate",
      "icon": "🕸️",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "dl",
      "label": "DataLoader",
      "sub": "batch IDs",
      "icon": "📦",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "1 IN (...) query",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Batched fetch",
      "steps": [
        {
          "from": "c",
          "to": "gql",
          "label": "order { customer }",
          "note": "Client asks for 20 orders and their customers in one request."
        },
        {
          "from": "gql",
          "to": "dl",
          "label": "20 load(id)",
          "note": "DataLoader coalesces 20 calls into one batch."
        },
        {
          "from": "dl",
          "to": "db",
          "label": "WHERE id IN (...)",
          "kind": "ok",
          "note": "1 SQL query instead of 20 — N+1 eliminated."
        }
      ]
    }
  ]
};
