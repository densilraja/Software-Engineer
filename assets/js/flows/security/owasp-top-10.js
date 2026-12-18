FLOWS["security/owasp-top-10"] = {
  "title": "SQL injection blocked vs vulnerable",
  "nodes": [
    {
      "id": "att",
      "label": "Attacker",
      "sub": "' OR 1=1--",
      "icon": "👾",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "api",
      "label": "API",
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
      "name": "String concat (BAD)",
      "steps": [
        {
          "from": "att",
          "to": "api",
          "label": "malicious input",
          "kind": "err",
          "note": "Input is glued directly into the SQL string."
        },
        {
          "from": "api",
          "to": "db",
          "label": "WHERE 1=1",
          "kind": "err",
          "note": "DB treats input as SQL code and dumps every user!"
        }
      ]
    },
    {
      "name": "PreparedStatement (SAFE)",
      "steps": [
        {
          "from": "att",
          "to": "api",
          "label": "malicious input",
          "note": "Input is bound strictly as a literal parameter."
        },
        {
          "from": "api",
          "to": "db",
          "label": "bind ? = literal",
          "kind": "ok",
          "note": "DB searches for that literal string — 0 rows leaked."
        }
      ]
    }
  ]
};
