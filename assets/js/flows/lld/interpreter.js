FLOWS["lld/interpreter"] = {
  "title": "Evaluating a discount rule written as text",
  "nodes": [
    {
      "id": "admin",
      "label": "Rule text",
      "sub": "amount > 500 AND city == BLR",
      "icon": "📝",
      "x": 140,
      "y": 90,
      "w": 260
    },
    {
      "id": "parser",
      "label": "Parser",
      "sub": "text → expression tree",
      "icon": "🔍",
      "x": 140,
      "y": 330,
      "w": 190
    },
    {
      "id": "and",
      "label": "AndExpr",
      "sub": "non-terminal",
      "icon": "🌳",
      "x": 520,
      "y": 200,
      "w": 150
    },
    {
      "id": "gt",
      "label": "GreaterThan",
      "sub": "amount > 500",
      "icon": "➕",
      "x": 830,
      "y": 100,
      "w": 170
    },
    {
      "id": "eq",
      "label": "Equals",
      "sub": "city == BLR",
      "icon": "🟰",
      "x": 830,
      "y": 310,
      "w": 170
    },
    {
      "id": "ctx",
      "label": "Context",
      "sub": "amount=740, city=BLR",
      "icon": "📦",
      "x": 520,
      "y": 440,
      "w": 200
    }
  ],
  "scenarios": [
    {
      "name": "Interpret",
      "steps": [
        {
          "from": "admin",
          "to": "parser",
          "label": "parse",
          "note": "A marketing admin writes a rule as text. The parser turns it into a tree of small expression objects.",
          "vars": {
            "Rule": "\"total > 500 AND city == BLR\""
          }
        },
        {
          "from": "parser",
          "to": "and",
          "label": "root",
          "kind": "ok",
          "note": "The root is an AND of two smaller expressions."
        },
        {
          "from": "ctx",
          "to": "and",
          "label": "interpret(ctx)",
          "note": "At checkout the tree is evaluated against the order data."
        },
        {
          "from": "and",
          "to": "gt",
          "label": "interpret",
          "kind": "ok",
          "note": "740 > 500 is true.",
          "vars": {
            "total_over_500": "true (₹740)"
          }
        },
        {
          "from": "and",
          "to": "eq",
          "label": "interpret",
          "kind": "ok",
          "note": "BLR == BLR is true.",
          "vars": {
            "city_is_BLR": "true"
          }
        },
        {
          "at": "and",
          "label": "true AND true",
          "kind": "ok",
          "note": "Each class knows how to evaluate itself, and the tree combines the answers. New operators are new small classes.",
          "vars": {
            "Discount": "applies"
          }
        }
      ]
    }
  ]
};
