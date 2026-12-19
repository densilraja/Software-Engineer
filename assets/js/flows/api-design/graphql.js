FLOWS["api-design/graphql"] = {
  "title": "The order history screen: 20 orders and their restaurants in one query",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "GraphQL",
      "icon": "📱",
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
          "label": "orders(last: 20) { restaurant { name } }",
          "note": "One request asks for exactly the fields the screen needs.",
          "vars": {
            "SQL_queries": "0"
          }
        },
        {
          "from": "gql",
          "to": "dl",
          "label": "20 x load(restaurantId)",
          "note": "Each order's resolver asks for its restaurant. DataLoader collects them."
        },
        {
          "from": "dl",
          "to": "db",
          "label": "WHERE id IN (...20 ids)",
          "note": "One SQL query instead of 20. The N+1 problem is gone.",
          "kind": "ok",
          "vars": {
            "SQL_queries": "2"
          }
        }
      ]
    }
  ]
};
