FLOWS["dbms/db-migrations-flyway"] = {
  "title": "Flyway applying V2 migration on app startup",
  "nodes": [
    {
      "id": "git",
      "label": "V2__coupon.sql",
      "sub": "in JAR",
      "icon": "📄",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "fw",
      "label": "Flyway",
      "sub": "checks history",
      "icon": "⚙️",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "db",
      "label": "Postgres",
      "sub": "orders table",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "hist",
      "label": "schema_history",
      "sub": "V1 applied",
      "icon": "📋",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Apply V2",
      "steps": [
        {
          "from": "fw",
          "to": "hist",
          "label": "check applied",
          "note": "Sees V1 is applied and V2 is new.",
          "vars": {
            "Applied": "V1",
            "Pending": "V2"
          }
        },
        {
          "from": "git",
          "to": "db",
          "label": "run V2 SQL",
          "kind": "ok",
          "note": "Adds coupon_code column cleanly.",
          "vars": {
            "Applied": "V1, V2"
          }
        },
        {
          "from": "fw",
          "to": "hist",
          "label": "record checksum",
          "kind": "ok",
          "note": "Logs V2 checksum so future restarts skip it.",
          "vars": {
            "Status": "Up to date"
          }
        }
      ]
    }
  ]
};
