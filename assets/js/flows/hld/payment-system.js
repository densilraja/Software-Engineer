FLOWS["hld/payment-system"] = {
  "title": "Charging Ravi ₹999 exactly once",
  "nodes": [
    {
      "id": "shop",
      "label": "Checkout",
      "sub": "merchant app",
      "icon": "🛒",
      "x": 90,
      "y": 250
    },
    {
      "id": "api",
      "label": "Payment API",
      "sub": "idempotency keys",
      "icon": "🧾",
      "x": 290,
      "y": 250,
      "w": 160
    },
    {
      "id": "risk",
      "label": "Risk / fraud",
      "sub": "rules + ML",
      "icon": "🛡️",
      "x": 290,
      "y": 80,
      "w": 140
    },
    {
      "id": "pdb",
      "label": "Payments DB",
      "sub": "state machine",
      "icon": "🗄️",
      "x": 290,
      "y": 440,
      "w": 150
    },
    {
      "id": "exec",
      "label": "Payment executor",
      "sub": "talks to PSP",
      "icon": "⚙️",
      "x": 540,
      "y": 250,
      "w": 170
    },
    {
      "id": "psp",
      "label": "PSP / bank",
      "sub": "card network, UPI",
      "icon": "🏦",
      "x": 820,
      "y": 250,
      "w": 150
    },
    {
      "id": "ledger",
      "label": "Ledger",
      "sub": "double entry",
      "icon": "📒",
      "x": 540,
      "y": 440,
      "w": 140
    },
    {
      "id": "wallet",
      "label": "Merchant balance",
      "sub": "payouts",
      "icon": "💰",
      "x": 820,
      "y": 440,
      "w": 160
    },
    {
      "id": "recon",
      "label": "Reconciliation",
      "sub": "nightly vs bank file",
      "icon": "🔍",
      "x": 820,
      "y": 80,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Successful charge",
      "steps": [
        {
          "from": "shop",
          "to": "api",
          "label": "POST /payments (Idempotency-Key)",
          "note": "Checkout sends ₹999, INR, UPI and a unique key.",
          "vars": {
            "State": "-",
            "Ledger": "0"
          }
        },
        {
          "from": "api",
          "to": "pdb",
          "label": "insert CREATED",
          "note": "One row per payment. The key is unique, so a duplicate request cannot create a second one.",
          "vars": {
            "State": "CREATED"
          }
        },
        {
          "from": "api",
          "to": "risk",
          "label": "score",
          "note": "Fraud checks: velocity, device, amount. Low risk."
        },
        {
          "from": "api",
          "to": "exec",
          "label": "execute",
          "note": "The executor calls the payment provider.",
          "vars": {
            "State": "PROCESSING"
          }
        },
        {
          "from": "exec",
          "to": "psp",
          "label": "authorise + capture",
          "note": "The provider talks to the bank over UPI."
        },
        {
          "from": "psp",
          "to": "exec",
          "label": "SUCCEEDED",
          "note": "It replies with a reference id."
        },
        {
          "from": "exec",
          "to": "pdb",
          "label": "state SUCCEEDED",
          "note": "States only move forward.",
          "vars": {
            "State": "SUCCEEDED"
          }
        },
        {
          "from": "exec",
          "to": "ledger",
          "label": "debit customer, credit merchant",
          "note": "Two entries that add up to zero.",
          "vars": {
            "Ledger": "balanced"
          }
        },
        {
          "from": "ledger",
          "to": "wallet",
          "label": "merchant +₹999",
          "note": "Paid out to the merchant in a later batch.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Timeout and retry",
      "steps": [
        {
          "from": "exec",
          "to": "psp",
          "label": "charge",
          "note": "Called again for another order.",
          "vars": {
            "State": "PROCESSING"
          }
        },
        {
          "from": "psp",
          "to": "exec",
          "label": "timeout",
          "note": "No reply. Was the money taken? We do not know.",
          "kind": "warn"
        },
        {
          "at": "pdb",
          "label": "stays PROCESSING",
          "note": "Never mark failed or charge again blindly."
        },
        {
          "from": "exec",
          "to": "psp",
          "label": "GET status (same key)",
          "note": "Ask the provider what happened, using the same key."
        },
        {
          "from": "shop",
          "to": "api",
          "label": "client retries",
          "note": "The checkout retries with the same key and gets the stored result, not a new charge.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Reconciliation",
      "steps": [
        {
          "from": "psp",
          "to": "recon",
          "label": "nightly settlement file",
          "note": "The provider sends what it actually settled.",
          "vars": {
            "Mismatches": "-"
          }
        },
        {
          "from": "recon",
          "to": "ledger",
          "label": "compare",
          "note": "Every line is matched with our ledger."
        },
        {
          "at": "recon",
          "label": "1 mismatch found",
          "note": "A payment the provider settled but we marked failed is flagged and fixed.",
          "kind": "warn",
          "vars": {
            "Mismatches": "1"
          }
        }
      ]
    }
  ]
};
