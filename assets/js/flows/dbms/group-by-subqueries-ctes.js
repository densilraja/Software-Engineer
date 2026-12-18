FLOWS["dbms/group-by-subqueries-ctes"] = {
  "title": "WHERE → GROUP BY → HAVING, and a CTE pipeline",
  "nodes": [
    {
      "id": "rows",
      "label": "orders",
      "sub": "10,000 rows",
      "icon": "🗃️",
      "x": 110,
      "y": 250
    },
    {
      "id": "where",
      "label": "WHERE",
      "sub": "status = 'PAID'",
      "icon": "🔎",
      "x": 330,
      "y": 110
    },
    {
      "id": "group",
      "label": "GROUP BY",
      "sub": "customer_id",
      "icon": "🧺",
      "x": 330,
      "y": 390
    },
    {
      "id": "having",
      "label": "HAVING",
      "sub": "SUM > 1,00,000",
      "icon": "⚖️",
      "x": 600,
      "y": 390
    },
    {
      "id": "cte",
      "label": "WITH paid AS (…)",
      "sub": "named step",
      "icon": "🧩",
      "w": 180,
      "x": 600,
      "y": 110
    },
    {
      "id": "out",
      "label": "Result",
      "sub": "VIP customers",
      "icon": "📋",
      "x": 880,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Aggregate",
      "steps": [
        {
          "from": "rows",
          "to": "where",
          "label": "filter rows",
          "note": "WHERE runs first and can't use aggregates."
        },
        {
          "from": "where",
          "to": "group",
          "label": "6,200 paid rows",
          "note": "Rows are bucketed by customer."
        },
        {
          "at": "group",
          "label": "COUNT(*), SUM(amount) per customer",
          "note": "One output row per group."
        },
        {
          "from": "group",
          "to": "having",
          "label": "1,450 groups",
          "note": "HAVING filters groups using aggregates."
        },
        {
          "from": "having",
          "to": "out",
          "label": "83 big spenders",
          "kind": "ok",
          "note": "83 big spenders",
          "code": "SELECT customer_id, SUM(amount_paise)\nFROM orders WHERE status='PAID'\nGROUP BY customer_id\nHAVING SUM(amount_paise) > 100000;"
        }
      ]
    },
    {
      "name": "CTE + EXISTS",
      "steps": [
        {
          "from": "rows",
          "to": "cte",
          "label": "paid totals per customer",
          "note": "A CTE names an intermediate result so the next step can use it."
        },
        {
          "from": "cte",
          "to": "out",
          "label": "join with customer",
          "note": "Reads top-down like a pipeline."
        },
        {
          "from": "out",
          "to": "rows",
          "label": "EXISTS(recent order?)",
          "kind": "ok",
          "note": "A correlated EXISTS checks each customer and stops at the first match."
        }
      ]
    }
  ]
};
