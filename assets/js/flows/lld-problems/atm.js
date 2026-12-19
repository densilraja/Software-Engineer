FLOWS["lld-problems/atm"] = {
  "title": "Withdrawing cash: states and note dispensing",
  "nodes": [
    {
      "id": "user",
      "label": "Customer",
      "sub": "card + PIN",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "atm",
      "label": "ATM",
      "sub": "current State",
      "icon": "🏧",
      "x": 330,
      "y": 250,
      "w": 130
    },
    {
      "id": "bank",
      "label": "BankService",
      "sub": "auth, debit",
      "icon": "🏦",
      "x": 600,
      "y": 90,
      "w": 150
    },
    {
      "id": "d2000",
      "label": "₹2000 handler",
      "sub": "chain link 1",
      "icon": "💵",
      "x": 600,
      "y": 300,
      "w": 160
    },
    {
      "id": "d500",
      "label": "₹500 handler",
      "sub": "chain link 2",
      "icon": "💵",
      "x": 850,
      "y": 300,
      "w": 150
    },
    {
      "id": "d100",
      "label": "₹100 handler",
      "sub": "chain link 3",
      "icon": "💵",
      "x": 850,
      "y": 450,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Withdraw ₹3,700",
      "steps": [
        {
          "from": "user",
          "to": "atm",
          "label": "insert card",
          "note": "Idle → CardInserted. Other buttons are ignored in this state.",
          "vars": {
            "State": "CardInserted"
          }
        },
        {
          "from": "atm",
          "to": "bank",
          "label": "verify PIN",
          "kind": "ok",
          "note": "PIN is checked by the bank. Three wrong tries block the card.",
          "vars": {
            "State": "Authenticated"
          }
        },
        {
          "from": "user",
          "to": "atm",
          "label": "withdraw 3700",
          "note": "Authenticated state accepts a withdrawal."
        },
        {
          "from": "atm",
          "to": "bank",
          "label": "debit 3700",
          "kind": "ok",
          "note": "The account is debited first, with a transaction id so a retry can't debit twice.",
          "vars": {
            "Balance": "-₹3,700 (txn id saved)"
          }
        },
        {
          "from": "atm",
          "to": "d2000",
          "label": "3700",
          "note": "The amount goes down a Chain of Responsibility, largest note first."
        },
        {
          "from": "d2000",
          "to": "d500",
          "label": "1×2000, pass 1700",
          "kind": "ok",
          "note": "One ₹2000 note, the rest is passed on.",
          "vars": {
            "Left": "₹1,700"
          }
        },
        {
          "from": "d500",
          "to": "d100",
          "label": "3×500, pass 200",
          "kind": "ok",
          "note": "Three ₹500 notes.",
          "vars": {
            "Left": "₹200"
          }
        },
        {
          "from": "d100",
          "to": "user",
          "label": "2×100, done",
          "kind": "ok",
          "note": "Two ₹100 notes. Cash is dispensed and the card returned; the ATM goes back to Idle.",
          "vars": {
            "Notes": "1x2000, 3x500, 2x100"
          }
        }
      ]
    }
  ]
};
