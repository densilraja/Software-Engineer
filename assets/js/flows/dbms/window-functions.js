FLOWS["dbms/window-functions"] = {
  "title": "PARTITION BY dept ORDER BY salary: ranks without collapsing rows",
  "nodes": [
    {
      "id": "tbl",
      "label": "employee",
      "sub": "12 rows",
      "icon": "🗃️",
      "x": 110,
      "y": 250
    },
    {
      "id": "eng",
      "label": "Partition: ENG",
      "sub": "900, 800, 800, 700",
      "icon": "🧑‍💻",
      "w": 190,
      "x": 400,
      "y": 110
    },
    {
      "id": "ops",
      "label": "Partition: OPS",
      "sub": "650, 600",
      "icon": "🛠️",
      "w": 170,
      "x": 400,
      "y": 390
    },
    {
      "id": "rank",
      "label": "RANK / DENSE_RANK",
      "sub": "1,2,2,4 · 1,2,2,3",
      "icon": "🏅",
      "w": 190,
      "x": 700,
      "y": 110
    },
    {
      "id": "lag",
      "label": "LAG / running SUM",
      "sub": "per row",
      "icon": "📈",
      "w": 170,
      "x": 700,
      "y": 390
    },
    {
      "id": "top",
      "label": "Top 3 per dept",
      "sub": "WHERE r <= 3",
      "icon": "🏆",
      "x": 900,
      "y": 250,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Rank",
      "steps": [
        {
          "from": "tbl",
          "to": "eng",
          "label": "PARTITION BY dept",
          "note": "Rows are split into windows per department.",
          "vars": {
            "Windows": "ENG"
          }
        },
        {
          "from": "tbl",
          "to": "ops",
          "label": "PARTITION BY dept",
          "note": "The OPS department gets its own window too.",
          "vars": {
            "Windows": "ENG, OPS"
          }
        },
        {
          "from": "eng",
          "to": "rank",
          "label": "ORDER BY salary DESC",
          "note": "Inside each window the rows are ordered and ranked.",
          "code": "DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC)"
        },
        {
          "at": "rank",
          "label": "ties: RANK skips (4), DENSE_RANK doesn't (3)",
          "kind": "warn",
          "note": "ROW_NUMBER would give 1,2,3,4.",
          "vars": {
            "RANK": "1,2,2,4",
            "DENSE": "1,2,2,3"
          }
        },
        {
          "from": "rank",
          "to": "top",
          "label": "outer query filters r ≤ 3",
          "kind": "ok",
          "note": "Window functions run after WHERE, so filter them in an outer query.",
          "vars": {
            "Result": "top 3 per dept"
          }
        }
      ]
    },
    {
      "name": "LAG & running total",
      "steps": [
        {
          "from": "ops",
          "to": "lag",
          "label": "LAG(salary) OVER (ORDER BY hired)",
          "note": "Each row can see the previous row's value…",
          "vars": {
            "Sees": "previous salary"
          }
        },
        {
          "at": "lag",
          "label": "SUM(amount) OVER (ORDER BY day)",
          "kind": "ok",
          "note": "…or a cumulative total, all without GROUP BY.",
          "vars": {
            "Running_total": "cumulative"
          }
        }
      ]
    }
  ]
};
