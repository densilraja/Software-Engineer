FLOWS["dbms/views"] = {
  "title": "Restaurant dashboard: a view vs a materialized view",
  "nodes": [
    {
      "id": "user",
      "label": "Analyst",
      "sub": "SELECT",
      "icon": "🧑‍💼",
      "x": 110,
      "y": 250
    },
    {
      "id": "view",
      "label": "View",
      "sub": "active_customer_orders",
      "icon": "🪟",
      "w": 200,
      "x": 400,
      "y": 110
    },
    {
      "id": "mv",
      "label": "Materialized view",
      "sub": "daily_revenue (indexed)",
      "icon": "🧊",
      "w": 200,
      "x": 400,
      "y": 390
    },
    {
      "id": "base",
      "label": "Base tables",
      "sub": "customer ⨝ orders",
      "icon": "🗃️",
      "w": 180,
      "x": 780,
      "y": 110
    },
    {
      "id": "job",
      "label": "Refresh job",
      "sub": "every hour",
      "icon": "⏰",
      "x": 780,
      "y": 390
    }
  ],
  "scenarios": [
    {
      "name": "View",
      "steps": [
        {
          "from": "user",
          "to": "view",
          "label": "SELECT * FROM active_customer_orders",
          "note": "Looks like a table."
        },
        {
          "from": "view",
          "to": "base",
          "label": "expands to the join query",
          "note": "The optimizer merges the view's SQL into yours."
        },
        {
          "from": "base",
          "to": "user",
          "label": "always current rows",
          "kind": "ok",
          "note": "Fresh data, but no faster than the underlying query.",
          "vars": {
            "Data": "live"
          }
        }
      ]
    },
    {
      "name": "Materialized view",
      "steps": [
        {
          "from": "job",
          "to": "mv",
          "label": "REFRESH MATERIALIZED VIEW CONCURRENTLY",
          "note": "The heavy aggregate is computed and stored.",
          "vars": {
            "Stored": "today's totals at 8:00 PM"
          }
        },
        {
          "from": "mv",
          "to": "base",
          "label": "scan once per refresh",
          "note": "Scan once per refresh"
        },
        {
          "from": "user",
          "to": "mv",
          "label": "dashboard query",
          "kind": "ok",
          "note": "Reads hit the small stored result: milliseconds.",
          "vars": {
            "Query_time": "5 ms"
          }
        },
        {
          "at": "mv",
          "label": "stale until next refresh",
          "kind": "warn",
          "note": "Orders placed since the last refresh aren't included yet.",
          "vars": {
            "Missing": "orders after 8:00 PM"
          }
        }
      ]
    }
  ]
};
