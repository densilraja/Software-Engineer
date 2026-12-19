FLOWS["testing/tdd"] = {
  "title": "Red, green, refactor: free delivery over ₹499",
  "nodes": [
    {
      "id": "r",
      "label": "1. Red",
      "sub": "failing test",
      "icon": "🔴",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "g",
      "label": "2. Green",
      "sub": "minimal code",
      "icon": "🟢",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "f",
      "label": "3. Refactor",
      "sub": "clean design",
      "icon": "🔵",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "One cycle",
      "steps": [
        {
          "at": "r",
          "label": "assert fails",
          "kind": "err",
          "note": "Write one failing test and watch it fail for the expected reason.",
          "vars": {
            "Test": "₹598 order should have ₹0 fee",
            "Result": "FAIL"
          }
        },
        {
          "from": "r",
          "to": "g",
          "label": "implement",
          "kind": "ok",
          "note": "Write the smallest code needed to pass.",
          "vars": {
            "Code": "if total > 499 fee = 0",
            "Result": "PASS"
          }
        },
        {
          "from": "g",
          "to": "f",
          "label": "clean up",
          "note": "Improve readability and remove duplication while keeping tests green.",
          "vars": {
            "Code": "FreeDeliveryRule class",
            "Result": "PASS"
          }
        },
        {
          "from": "f",
          "to": "r",
          "label": "next case",
          "note": "Pick the next edge case and repeat.",
          "vars": {
            "Next": "exactly ₹499 order"
          }
        }
      ]
    }
  ]
};
