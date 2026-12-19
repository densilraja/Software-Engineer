FLOWS["sdlc/testing-pyramid"] = {
  "title": "A bug caught at the cheapest level",
  "nodes": [
    {
      "id": "commit",
      "label": "Commit",
      "sub": "GST rounding change",
      "icon": "💾",
      "w": 170,
      "x": 110,
      "y": 250
    },
    {
      "id": "unit",
      "label": "Unit tests",
      "sub": "2,400 · 40 s",
      "icon": "🔬",
      "w": 170,
      "x": 420,
      "y": 420
    },
    {
      "id": "integ",
      "label": "Integration",
      "sub": "180 · 4 min",
      "icon": "🧩",
      "w": 170,
      "x": 420,
      "y": 250
    },
    {
      "id": "e2e",
      "label": "E2E",
      "sub": "25 · 15 min",
      "icon": "🌐",
      "w": 160,
      "x": 420,
      "y": 80
    },
    {
      "id": "prod",
      "label": "Production",
      "sub": "customers",
      "icon": "🏭",
      "w": 160,
      "x": 820,
      "y": 80
    },
    {
      "id": "fix",
      "label": "Developer fix",
      "sub": "minutes later",
      "icon": "🛠️",
      "w": 170,
      "x": 820,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Caught by unit test",
      "steps": [
        {
          "from": "commit",
          "to": "unit",
          "label": "CI runs unit tests first",
          "note": "Cheapest, fastest feedback."
        },
        {
          "at": "unit",
          "label": "PriceCalculatorTest fails",
          "kind": "err",
          "note": "₹99.995 rounded wrongly: precise failure message, exact class.",
          "vars": {
            "Failed": "GST rounding ₹99.995"
          }
        },
        {
          "from": "unit",
          "to": "fix",
          "label": "feedback in 40 s",
          "kind": "ok",
          "note": "Fixed before anyone else is affected.",
          "vars": {
            "Feedback": "40s"
          }
        }
      ]
    },
    {
      "name": "Only E2E tests",
      "steps": [
        {
          "from": "commit",
          "to": "e2e",
          "label": "no unit tests (ice-cream cone)",
          "kind": "warn",
          "note": "Only slow UI tests exist."
        },
        {
          "at": "e2e",
          "label": "checkout test flaky, rerun…",
          "kind": "warn",
          "note": "15-minute runs, unclear failure location.",
          "vars": {
            "Run": "15 min, flaky"
          }
        },
        {
          "from": "e2e",
          "to": "prod",
          "label": "edge case not covered",
          "kind": "err",
          "note": "E2E tests cover few paths; the rounding bug ships.",
          "vars": {
            "Bug": "shipped"
          }
        },
        {
          "from": "prod",
          "to": "fix",
          "label": "found by customers days later",
          "kind": "err",
          "note": "The most expensive place to find a bug.",
          "vars": {
            "Found_by": "customers, 3 days later"
          }
        }
      ]
    }
  ]
};
