FLOWS["nosql"] = {
  "title": "The food app uses four databases, each for one job",
  "nodes": [
    {
      "id": "api",
      "label": "App Services",
      "sub": "polyglot",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "pg",
      "label": "Postgres",
      "sub": "orders (ACID)",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 355
    },
    {
      "id": "mg",
      "label": "MongoDB",
      "sub": "product catalog",
      "icon": "🍃",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 355
    },
    {
      "id": "cs",
      "label": "Cassandra",
      "sub": "activity logs",
      "icon": "👁️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 355
    },
    {
      "id": "rd",
      "label": "Redis",
      "sub": "sessions/cache",
      "icon": "⚡",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Right tool per job",
      "steps": [
        {
          "from": "api",
          "to": "pg",
          "label": "ACID checkout",
          "note": "Financial transactions live in PostgreSQL.",
          "vars": {
            "Orders_payments": "PostgreSQL"
          }
        },
        {
          "from": "api",
          "to": "mg",
          "label": "flexible catalog",
          "note": "Products with varying attributes live in MongoDB.",
          "vars": {
            "Menu_items": "MongoDB"
          }
        },
        {
          "from": "api",
          "to": "cs",
          "label": "high-write events",
          "note": "Massive append-only logs live in Cassandra.",
          "vars": {
            "Rider_GPS_pings": "Cassandra"
          }
        },
        {
          "from": "api",
          "to": "rd",
          "label": "sub-ms cache",
          "kind": "ok",
          "note": "Hot reads and sessions stay in Redis.",
          "vars": {
            "Sessions_cart": "Redis"
          }
        }
      ]
    }
  ]
};
