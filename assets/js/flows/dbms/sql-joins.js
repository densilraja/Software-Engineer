FLOWS["dbms/sql-joins"] = {
  "title": "How a query is logically evaluated, and INNER vs LEFT JOIN",
  "nodes": [
    {
      "id": "from",
      "label": "FROM + JOIN",
      "sub": "customers ⋈ orders",
      "icon": "🔗",
      "w": 180,
      "x": 120,
      "y": 80
    },
    {
      "id": "where",
      "label": "WHERE",
      "sub": "row filter",
      "icon": "🔍",
      "x": 120,
      "y": 250
    },
    {
      "id": "group",
      "label": "GROUP BY",
      "sub": "per customer",
      "icon": "🧺",
      "x": 120,
      "y": 420
    },
    {
      "id": "having",
      "label": "HAVING",
      "sub": "group filter",
      "icon": "🚦",
      "x": 420,
      "y": 420
    },
    {
      "id": "select",
      "label": "SELECT",
      "sub": "name, COUNT(o.id)",
      "icon": "📝",
      "w": 170,
      "x": 420,
      "y": 250
    },
    {
      "id": "order",
      "label": "ORDER BY / LIMIT",
      "sub": "",
      "icon": "↕️",
      "w": 170,
      "x": 420,
      "y": 80
    },
    {
      "id": "cust",
      "label": "customers",
      "sub": "Asha, Ravi, Meena",
      "icon": "👥",
      "w": 170,
      "x": 800,
      "y": 80
    },
    {
      "id": "ord",
      "label": "orders",
      "sub": "Asha×2, Ravi×1",
      "icon": "🧾",
      "w": 170,
      "x": 800,
      "y": 250
    },
    {
      "id": "result",
      "label": "Result",
      "sub": "",
      "icon": "📊",
      "w": 170,
      "x": 800,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Logical order",
      "steps": [
        {
          "from": "from",
          "to": "where",
          "label": "joined rows",
          "note": "Tables are combined first."
        },
        {
          "from": "where",
          "to": "group",
          "label": "placed_at ≥ 2026",
          "note": "WHERE removes individual rows.",
          "vars": {
            "Rows": "orders this year"
          }
        },
        {
          "from": "group",
          "to": "having",
          "label": "groups",
          "note": "Rows are bucketed per customer and aggregates computed."
        },
        {
          "from": "having",
          "to": "select",
          "label": "COUNT > 1 only",
          "note": "HAVING filters whole groups.",
          "vars": {
            "Kept": "customers with 2+ orders"
          }
        },
        {
          "from": "select",
          "to": "order",
          "label": "project columns",
          "kind": "ok",
          "note": "Then sort and limit."
        }
      ]
    },
    {
      "name": "INNER vs LEFT",
      "steps": [
        {
          "from": "cust",
          "to": "ord",
          "label": "INNER JOIN on customer_id",
          "note": "Only customers with at least one order match."
        },
        {
          "from": "ord",
          "to": "result",
          "label": "Asha 2, Ravi 1",
          "kind": "warn",
          "note": "Meena has no orders, so she disappears.",
          "vars": {
            "Result": "Asha 2, Ravi 1"
          }
        },
        {
          "from": "cust",
          "to": "ord",
          "label": "LEFT JOIN",
          "note": "Keep every left row; fill right side with NULL when there's no match."
        },
        {
          "from": "ord",
          "to": "result",
          "label": "Asha 2, Ravi 1, Meena 0",
          "kind": "ok",
          "note": "COUNT(o.id) counts non-NULL values, so Meena gets 0.",
          "vars": {
            "Result": "Asha 2, Ravi 1, Meena 0"
          }
        }
      ]
    }
  ]
};
