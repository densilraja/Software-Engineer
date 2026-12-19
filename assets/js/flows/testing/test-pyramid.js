FLOWS["testing/test-pyramid"] = {
  "title": "Feedback speed across the pyramid",
  "nodes": [
    {
      "id": "u",
      "label": "Unit (70%)",
      "sub": "~2 ms each",
      "icon": "⚡",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "i",
      "label": "Integration (20%)",
      "sub": "~300 ms each",
      "icon": "🔗",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "e",
      "label": "E2E (10%)",
      "sub": "~5 s each",
      "icon": "🌐",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Catch bugs early",
      "steps": [
        {
          "at": "u",
          "label": "catch logic bug",
          "kind": "ok",
          "note": "A null-check or rounding error fails instantly in the IDE before you even commit.",
          "vars": {
            "Caught": "rounding bug in GST, 2 ms"
          }
        },
        {
          "from": "u",
          "to": "i",
          "label": "verify wiring",
          "note": "Integration tests confirm JSON mapping, SQL queries and Spring security rules.",
          "vars": {
            "Caught": "wrong JSON field name, 3 s"
          }
        },
        {
          "from": "i",
          "to": "e",
          "label": "verify checkout",
          "kind": "warn",
          "note": "Keep E2E strictly for high-value journeys like login, search and checkout.",
          "vars": {
            "Checked": "search, add, pay, 2 min"
          }
        }
      ]
    }
  ]
};
