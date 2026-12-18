FLOWS["dbms/indexing"] = {
  "title": "Full table scan vs a B+ tree index lookup",
  "nodes": [
    {
      "id": "q",
      "label": "Query",
      "sub": "WHERE customer_id = 42",
      "icon": "🔎",
      "w": 200,
      "x": 130,
      "y": 250
    },
    {
      "id": "root",
      "label": "Root page",
      "sub": "[ 50 | 100 ]",
      "icon": "🌳",
      "w": 160,
      "x": 420,
      "y": 70
    },
    {
      "id": "inner",
      "label": "Internal page",
      "sub": "[ 10 | 30 | 45 ]",
      "icon": "🌿",
      "w": 170,
      "x": 420,
      "y": 250
    },
    {
      "id": "leaf",
      "label": "Leaf page",
      "sub": "42 → (page 812, slot 3)",
      "icon": "🍃",
      "w": 200,
      "x": 420,
      "y": 430
    },
    {
      "id": "heap",
      "label": "Table (heap)",
      "sub": "10M rows, 120k pages",
      "icon": "🗄️",
      "w": 180,
      "x": 820,
      "y": 250
    },
    {
      "id": "plan",
      "label": "Planner",
      "sub": "cost-based",
      "icon": "🧠",
      "x": 820,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "No index",
      "steps": [
        {
          "from": "q",
          "to": "plan",
          "label": "plan?",
          "note": "Without an index the only option is a sequential scan."
        },
        {
          "from": "plan",
          "to": "heap",
          "label": "Seq Scan",
          "kind": "warn",
          "note": "Read all 120,000 pages and test every row."
        },
        {
          "at": "heap",
          "label": "~2 s, heavy I/O",
          "kind": "err",
          "note": "Fine for small tables, terrible for hot queries on big ones."
        }
      ]
    },
    {
      "name": "B+ tree index",
      "steps": [
        {
          "from": "q",
          "to": "plan",
          "label": "idx_orders_customer exists",
          "note": "The planner estimates few matching rows: an index scan is cheaper."
        },
        {
          "from": "plan",
          "to": "root",
          "label": "42 < 50 → go left",
          "note": "Root page is almost always cached in memory."
        },
        {
          "from": "root",
          "to": "inner",
          "label": "30 ≤ 42 < 45",
          "note": "One page read per level."
        },
        {
          "from": "inner",
          "to": "leaf",
          "label": "find key 42",
          "note": "Leaves hold keys and row pointers, linked for range scans."
        },
        {
          "from": "leaf",
          "to": "heap",
          "label": "fetch page 812",
          "kind": "ok",
          "note": "About 4 page reads instead of 120,000."
        }
      ]
    }
  ]
};
