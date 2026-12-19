FLOWS["java/locks"] = {
  "title": "Two payments from Ravi's wallet at the same moment",
  "nodes": [
    {
      "id": "a",
      "label": "Checkout A",
      "sub": "pay ₹598",
      "icon": "🛒",
      "x": 120,
      "y": 140
    },
    {
      "id": "b",
      "label": "Checkout B",
      "sub": "pay ₹598",
      "icon": "🛒",
      "x": 120,
      "y": 400
    },
    {
      "id": "lock",
      "label": "ReentrantLock",
      "sub": "wallet 7",
      "icon": "🔒",
      "x": 470,
      "y": 260
    },
    {
      "id": "bal",
      "label": "Balance",
      "sub": "₹1,000",
      "icon": "💰",
      "x": 820,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "tryLock with timeout",
      "steps": [
        {
          "from": "a",
          "to": "lock",
          "label": "tryLock(2s)",
          "note": "A gets the lock at once.",
          "vars": {
            "Owner": "A",
            "Balance": "₹1,000"
          }
        },
        {
          "from": "b",
          "to": "lock",
          "label": "tryLock(2s)",
          "note": "B waits, at most 2 seconds.",
          "vars": {
            "Waiting": "B"
          }
        },
        {
          "from": "lock",
          "to": "bal",
          "label": "A pays ₹598",
          "note": "Checked and debited inside the lock.",
          "vars": {
            "Balance": "₹402"
          }
        },
        {
          "from": "a",
          "to": "lock",
          "label": "unlock in finally",
          "note": "B is admitted.",
          "vars": {
            "Owner": "B"
          }
        },
        {
          "from": "lock",
          "to": "bal",
          "label": "B needs ₹598",
          "note": "Only ₹402 left, so B is refused cleanly.",
          "kind": "warn",
          "vars": {
            "Result_B": "insufficient balance"
          },
          "code": "if (!lock.tryLock(2, TimeUnit.SECONDS)) return false;\ntry {\n    if (balance < amount) return false;\n    balance -= amount;\n    return true;\n} finally {\n    lock.unlock();\n}",
          "lang": "java"
        }
      ]
    }
  ]
};
