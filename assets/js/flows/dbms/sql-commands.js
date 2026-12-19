FLOWS["dbms/sql-commands"] = {
  "title": "DDL builds the table, DML fills it, DCL grants, TCL commits",
  "nodes": [
    {
      "id": "dev",
      "label": "DBA / migration",
      "sub": "Flyway V1__init.sql",
      "icon": "👩‍💻",
      "w": 180,
      "x": 120,
      "y": 90
    },
    {
      "id": "app",
      "label": "orders app",
      "sub": "user orders_app",
      "icon": "☕",
      "x": 120,
      "y": 280
    },
    {
      "id": "engine",
      "label": "SQL engine",
      "sub": "parse → plan → execute",
      "icon": "⚙️",
      "w": 190,
      "x": 450,
      "y": 200
    },
    {
      "id": "cat",
      "label": "Catalog",
      "sub": "table definitions",
      "icon": "📚",
      "x": 800,
      "y": 70
    },
    {
      "id": "tbl",
      "label": "customer table",
      "sub": "rows",
      "icon": "🗃️",
      "w": 160,
      "x": 800,
      "y": 220
    },
    {
      "id": "acl",
      "label": "Privileges",
      "sub": "GRANT list",
      "icon": "🛂",
      "x": 800,
      "y": 370
    },
    {
      "id": "wal",
      "label": "Transaction log",
      "sub": "COMMIT / ROLLBACK",
      "icon": "📒",
      "w": 170,
      "x": 450,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Families",
      "steps": [
        {
          "from": "dev",
          "to": "engine",
          "label": "DDL: CREATE TABLE customer",
          "note": "DDL defines structure.",
          "code": "CREATE TABLE customer (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  email VARCHAR(255) NOT NULL UNIQUE\n);"
        },
        {
          "from": "engine",
          "to": "cat",
          "label": "store definition",
          "note": "The table definition lives in the system catalog.",
          "vars": {
            "Table": "customer"
          }
        },
        {
          "from": "dev",
          "to": "acl",
          "label": "DCL: GRANT SELECT, INSERT TO orders_app",
          "note": "DCL controls who may do what.",
          "vars": {
            "orders_app": "SELECT, INSERT"
          }
        },
        {
          "from": "app",
          "to": "engine",
          "label": "TCL: BEGIN; DML: INSERT …",
          "note": "DML changes rows inside a transaction.",
          "vars": {
            "Tx": "open"
          }
        },
        {
          "from": "engine",
          "to": "acl",
          "label": "check privilege",
          "kind": "ok",
          "note": "The INSERT is allowed for orders_app."
        },
        {
          "from": "engine",
          "to": "tbl",
          "label": "write row",
          "note": "Write row",
          "vars": {
            "Row": "Ravi added"
          }
        },
        {
          "from": "app",
          "to": "wal",
          "label": "TCL: COMMIT",
          "kind": "ok",
          "note": "COMMIT makes the change durable and visible.",
          "vars": {
            "Committed": "yes"
          }
        }
      ]
    },
    {
      "name": "SELECT order",
      "steps": [
        {
          "from": "app",
          "to": "engine",
          "label": "SELECT … WHERE … GROUP BY … ORDER BY",
          "note": "Written in one order…"
        },
        {
          "at": "engine",
          "label": "FROM → WHERE → GROUP BY → HAVING",
          "note": "…evaluated in another: rows first, then groups."
        },
        {
          "at": "engine",
          "label": "SELECT → DISTINCT → ORDER BY → LIMIT",
          "kind": "ok",
          "note": "So SELECT aliases work in ORDER BY but not in WHERE."
        }
      ]
    }
  ]
};
