FLOWS["dbms/query-optimization"] = {
  "title": "Planner choices before and after adding an index",
  "nodes": [
    {
      "id": "sql",
      "label": "SQL",
      "sub": "orders last 7 days",
      "icon": "📝",
      "x": 100,
      "y": 250
    },
    {
      "id": "parser",
      "label": "Parser / rewriter",
      "sub": "query tree",
      "icon": "🌲",
      "w": 170,
      "x": 330,
      "y": 100
    },
    {
      "id": "stats",
      "label": "Statistics",
      "sub": "pg_statistic",
      "icon": "📊",
      "x": 330,
      "y": 400
    },
    {
      "id": "planner",
      "label": "Planner",
      "sub": "cost estimates",
      "icon": "🧠",
      "x": 570,
      "y": 250
    },
    {
      "id": "seq",
      "label": "Seq Scan plan",
      "sub": "cost 52000",
      "icon": "🐌",
      "w": 160,
      "x": 850,
      "y": 100
    },
    {
      "id": "idx",
      "label": "Index Scan plan",
      "sub": "cost 180",
      "icon": "⚡",
      "w": 160,
      "x": 850,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Slow plan",
      "steps": [
        {
          "from": "sql",
          "to": "parser",
          "label": "parse",
          "note": "SQL becomes a query tree; views are expanded."
        },
        {
          "from": "parser",
          "to": "planner",
          "label": "possible plans",
          "note": "The planner enumerates access methods and join orders."
        },
        {
          "from": "stats",
          "to": "planner",
          "label": "est. 0.5% rows match",
          "note": "Statistics estimate selectivity of placed_at > now()-7d."
        },
        {
          "from": "planner",
          "to": "seq",
          "label": "only option: Seq Scan",
          "kind": "warn",
          "note": "No index on placed_at."
        },
        {
          "at": "seq",
          "label": "actual 1.8 s",
          "kind": "err",
          "note": "EXPLAIN ANALYZE shows most time in the Seq Scan node."
        }
      ]
    },
    {
      "name": "After index",
      "steps": [
        {
          "at": "idx",
          "label": "CREATE INDEX CONCURRENTLY ON orders(placed_at)",
          "note": "Built without blocking writes."
        },
        {
          "from": "stats",
          "to": "planner",
          "label": "ANALYZE: fresh stats",
          "note": "Accurate estimates matter as much as the index."
        },
        {
          "from": "planner",
          "to": "seq",
          "label": "cost 52000",
          "note": "Still considered…"
        },
        {
          "from": "planner",
          "to": "idx",
          "label": "cost 180 → chosen",
          "kind": "ok",
          "note": "The cheapest estimated plan wins."
        },
        {
          "at": "idx",
          "label": "actual 4 ms",
          "kind": "ok",
          "note": "Re-run EXPLAIN ANALYZE to confirm estimated ≈ actual rows."
        }
      ]
    }
  ]
};
