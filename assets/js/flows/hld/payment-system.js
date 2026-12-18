FLOWS["hld/payment-system"] = {
  "title": "Charging a customer exactly once",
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
          "note": "The checkout sends amount, currency, payment method and a unique idempotency key."
        },
        {
          "from": "api",
          "to": "pdb",
          "label": "insert CREATED",
          "kind": "ok",
          "note": "A payment row is created in state CREATED. The key is unique, so a retry finds the same row."
        },
        {
          "from": "api",
          "to": "risk",
          "label": "score",
          "kind": "ok",
          "note": "Fraud checks run: velocity, device, country, amount. Low risk passes."
        },
        {
          "from": "api",
          "to": "exec",
          "label": "execute",
          "note": "The executor calls the payment service provider."
        },
        {
          "from": "exec",
          "to": "psp",
          "label": "authorize + capture",
          "note": "The PSP talks to the card network or UPI and the bank."
        },
        {
          "from": "psp",
          "to": "exec",
          "label": "SUCCEEDED",
          "kind": "ok",
          "note": "The PSP replies with a reference id."
        },
        {
          "from": "exec",
          "to": "pdb",
          "label": "state → SUCCEEDED",
          "kind": "ok",
          "note": "The state changes only forward: CREATED → PROCESSING → SUCCEEDED."
        },
        {
          "from": "exec",
          "to": "ledger",
          "label": "debit customer, credit merchant",
          "kind": "ok",
          "note": "Two ledger entries that sum to zero. Money is never just a number that gets updated."
        },
        {
          "from": "ledger",
          "to": "wallet",
          "label": "balance +₹999",
          "kind": "ok",
          "note": "The merchant's balance grows and is paid out later in a batch."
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
          "note": "The executor calls the PSP."
        },
        {
          "from": "psp",
          "to": "exec",
          "label": "timeout",
          "kind": "err",
          "note": "No reply. We do not know if the card was charged."
        },
        {
          "at": "pdb",
          "label": "state stays PROCESSING",
          "kind": "warn",
          "note": "Never mark it failed or charge again blindly."
        },
        {
          "from": "exec",
          "to": "psp",
          "label": "GET status (same key)",
          "kind": "ok",
          "note": "The executor asks the PSP for the status using the same idempotency key. The PSP says it already succeeded, so no second charge happens."
        },
        {
          "from": "shop",
          "to": "api",
          "label": "client retries POST",
          "kind": "ok",
          "note": "The checkout retries with the same key and gets the stored result, not a new payment."
        }
      ]
    },
    {
      "name": "Reconciliation",
      "steps": [
        {
          "from": "psp",
          "to": "recon",
          "label": "settlement file",
          "note": "Every night the PSP sends a file of what it actually settled."
        },
        {
          "from": "recon",
          "to": "ledger",
          "label": "compare",
          "note": "Each line is matched with our ledger entries."
        },
        {
          "at": "recon",
          "label": "mismatch found",
          "kind": "warn",
          "note": "Anything missing on either side is flagged for automatic fix or manual review."
        }
      ]
    }
  ]
};
