FLOWS["dbms/sql-interview-queries"] = {
  "title": "Solving \"highest paid per department\" and \"delete duplicates\" step by step",
  "nodes": [
    {
      "id": "emp",
      "label": "employee",
      "sub": "6 rows",
      "icon": "🗃️",
      "x": 110,
      "y": 130
    },
    {
      "id": "win",
      "label": "RANK() OVER",
      "sub": "PARTITION BY dept_id",
      "icon": "🏅",
      "w": 180,
      "x": 400,
      "y": 130
    },
    {
      "id": "filter",
      "label": "Outer WHERE r = 1",
      "icon": "🔎",
      "w": 170,
      "x": 680,
      "y": 130
    },
    {
      "id": "res1",
      "label": "ENG: Asha 900",
      "sub": "OPS: Kiran 650",
      "icon": "🏆",
      "w": 170,
      "x": 900,
      "y": 130
    },
    {
      "id": "cust",
      "label": "customer",
      "sub": "dup emails",
      "icon": "👥",
      "x": 110,
      "y": 390
    },
    {
      "id": "grp",
      "label": "GROUP BY email",
      "sub": "MIN(id) per email",
      "icon": "🧺",
      "w": 170,
      "x": 400,
      "y": 390
    },
    {
      "id": "del",
      "label": "DELETE id NOT IN (…)",
      "icon": "🧹",
      "w": 190,
      "x": 680,
      "y": 390
    },
    {
      "id": "res2",
      "label": "unique emails",
      "icon": "✅",
      "x": 900,
      "y": 390,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Top per group",
      "steps": [
        {
          "from": "emp",
          "to": "win",
          "label": "rank salaries inside each dept",
          "note": "Window functions keep every row and add a rank.",
          "code": "RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r",
          "vars": {
            "Ranked": "every row"
          }
        },
        {
          "from": "win",
          "to": "filter",
          "label": "wrap in subquery",
          "note": "You can't filter a window function in the same WHERE, so wrap it."
        },
        {
          "from": "filter",
          "to": "res1",
          "label": "r = 1",
          "kind": "ok",
          "note": "One top earner per department (ties included with RANK).",
          "vars": {
            "Result": "1 per department"
          }
        }
      ]
    },
    {
      "name": "Delete duplicates",
      "steps": [
        {
          "from": "cust",
          "to": "grp",
          "label": "HAVING COUNT(*) > 1",
          "note": "First find which emails repeat.",
          "vars": {
            "Repeated": "3 emails"
          }
        },
        {
          "from": "grp",
          "to": "del",
          "label": "keep MIN(id) per email",
          "note": "Keep MIN(id) per email",
          "code": "DELETE FROM customer\nWHERE id NOT IN (SELECT MIN(id) FROM customer GROUP BY email);"
        },
        {
          "from": "del",
          "to": "res2",
          "label": "duplicates removed",
          "kind": "ok",
          "note": "Then add a UNIQUE constraint so it can't happen again.",
          "vars": {
            "Duplicates": "deleted, UNIQUE added"
          }
        }
      ]
    }
  ]
};
