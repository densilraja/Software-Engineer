FLOWS["testing/junit5"] = {
  "title": "Testing the cart: JUnit 5 lifecycle",
  "nodes": [
    {
      "id": "ba",
      "label": "@BeforeAll",
      "sub": "once (static)",
      "icon": "1️⃣",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "be",
      "label": "@BeforeEach",
      "sub": "fresh setup",
      "icon": "2️⃣",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "t",
      "label": "@Test",
      "sub": "arrange/act/assert",
      "icon": "🧪",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "ae",
      "label": "@AfterEach",
      "sub": "cleanup",
      "icon": "3️⃣",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 355
    },
    {
      "id": "aa",
      "label": "@AfterAll",
      "sub": "teardown once",
      "icon": "4️⃣",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Execution order",
      "steps": [
        {
          "from": "ba",
          "to": "be",
          "label": "init suite",
          "note": "@BeforeAll runs once before any test method starts.",
          "vars": {
            "Menu": "loaded once"
          }
        },
        {
          "from": "be",
          "to": "t",
          "label": "fresh fixture",
          "note": "@BeforeEach sets up clean state for a single test.",
          "vars": {
            "Cart": "new, empty"
          }
        },
        {
          "at": "t",
          "label": "assertEquals",
          "kind": "ok",
          "note": "The test adds 2 Chicken Biryani at ₹299 and checks the total is ₹598.",
          "vars": {
            "Cart_total": "₹598 (2 Biryani), test passed"
          }
        },
        {
          "from": "t",
          "to": "ae",
          "label": "reset",
          "note": "@AfterEach cleans up per-test resources.",
          "vars": {
            "Cart": "cleared"
          }
        },
        {
          "from": "ae",
          "to": "aa",
          "label": "finish",
          "kind": "ok",
          "note": "@AfterAll runs once after all tests in the class complete.",
          "vars": {
            "Menu": "closed"
          }
        }
      ]
    }
  ]
};
