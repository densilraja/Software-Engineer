FLOWS["security/owasp-top-10"] = {
  "title": "SQL injection on the restaurant search",
  "nodes": [
    {
      "id": "att",
      "label": "Attacker",
      "sub": "search box",
      "icon": "👾",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "api",
      "label": "search API",
      "sub": "query builder",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "users table",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "String concatenation (bad)",
      "steps": [
        {
          "from": "att",
          "to": "api",
          "label": "name = x' OR '1'='1",
          "note": "The attacker types SQL into the search box.",
          "vars": {
            "Rows_leaked": "0"
          }
        },
        {
          "from": "api",
          "to": "db",
          "label": "WHERE name = 'x' OR '1'='1'",
          "note": "The input becomes part of the SQL, so the query returns every row, including private ones.",
          "kind": "err",
          "vars": {
            "Rows_leaked": "all"
          }
        }
      ]
    },
    {
      "name": "PreparedStatement (safe)",
      "steps": [
        {
          "from": "att",
          "to": "api",
          "label": "same input",
          "note": "The same attack.",
          "vars": {
            "Rows_leaked": "0"
          }
        },
        {
          "from": "api",
          "to": "db",
          "label": "bind ? = literal text",
          "note": "The input is only ever data. The DB looks for a dish literally named that and finds none.",
          "kind": "ok"
        }
      ]
    }
  ]
};
