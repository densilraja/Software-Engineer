FLOWS["lld-problems/splitwise"] = {
  "title": "Adding an expense and settling up",
  "nodes": [
    {
      "id": "payer",
      "label": "Asha paid ₹3,000",
      "sub": "dinner",
      "icon": "🧾",
      "x": 120,
      "y": 120,
      "w": 180
    },
    {
      "id": "split",
      "label": "SplitStrategy",
      "sub": "EQUAL / EXACT / PERCENT",
      "icon": "➗",
      "x": 420,
      "y": 120,
      "w": 210
    },
    {
      "id": "bal",
      "label": "Balance sheet",
      "sub": "net per user",
      "icon": "📒",
      "x": 720,
      "y": 120,
      "w": 160
    },
    {
      "id": "simplify",
      "label": "Simplify debts",
      "sub": "greedy max-heap",
      "icon": "🧮",
      "x": 720,
      "y": 380,
      "w": 170
    },
    {
      "id": "settle",
      "label": "Settlements",
      "sub": "fewest payments",
      "icon": "🤝",
      "x": 420,
      "y": 380,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Split and settle",
      "steps": [
        {
          "from": "payer",
          "to": "split",
          "label": "EQUAL among 3",
          "note": "The expense says who paid and how to split it.",
          "vars": {
            "Expense": "₹3,000 by Asha"
          }
        },
        {
          "from": "split",
          "to": "bal",
          "label": "+2000 Asha, -1000 Ravi, -1000 Meena",
          "kind": "ok",
          "note": "Each split changes the net balance of every person involved. Nets always sum to zero.",
          "vars": {
            "Asha": "+2000",
            "Ravi": "-1000",
            "Meena": "-1000"
          }
        },
        {
          "from": "bal",
          "to": "simplify",
          "label": "many expenses later",
          "note": "After a trip, people owe each other in many directions."
        },
        {
          "from": "simplify",
          "to": "settle",
          "label": "largest debtor pays largest creditor",
          "kind": "ok",
          "note": "Repeatedly match the biggest negative with the biggest positive balance; this gives at most n-1 payments.",
          "vars": {
            "Payments": "fewest possible"
          }
        },
        {
          "at": "split",
          "label": "percent ≠ 100",
          "kind": "err",
          "note": "Invalid splits (percentages not summing to 100, exact amounts not matching the total) are rejected.",
          "vars": {
            "Invalid": "percent not 100"
          }
        }
      ]
    }
  ]
};
