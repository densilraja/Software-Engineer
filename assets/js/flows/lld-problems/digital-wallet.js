FLOWS["lld-problems/digital-wallet"] = {
  "title": "Transferring money between wallets safely",
  "nodes": [
    {
      "id": "a",
      "label": "Wallet A",
      "sub": "₹1,000",
      "icon": "👛",
      "x": 120,
      "y": 130
    },
    {
      "id": "b",
      "label": "Wallet B",
      "sub": "₹200",
      "icon": "👛",
      "x": 120,
      "y": 390
    },
    {
      "id": "svc",
      "label": "TransferService",
      "sub": "lock ordering",
      "icon": "🔁",
      "x": 450,
      "y": 250,
      "w": 180
    },
    {
      "id": "idem",
      "label": "Idempotency store",
      "sub": "request ids",
      "icon": "🧷",
      "x": 780,
      "y": 100,
      "w": 180
    },
    {
      "id": "txn",
      "label": "Transactions",
      "sub": "debit + credit",
      "icon": "📒",
      "x": 780,
      "y": 400,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Transfer ₹300",
      "steps": [
        {
          "from": "a",
          "to": "svc",
          "label": "send 300 to B (req r-77)",
          "note": "Every request carries a unique id.",
          "vars": {
            "A": "₹1000",
            "B": "₹200"
          }
        },
        {
          "from": "svc",
          "to": "idem",
          "label": "seen r-77?",
          "kind": "ok",
          "note": "First time, so continue. A retry with the same id returns the first result.",
          "vars": {
            "Request": "r-77 new"
          }
        },
        {
          "at": "svc",
          "label": "lock lower id first",
          "note": "Always lock the two wallets in id order, so A→B and B→A at the same time can't deadlock."
        },
        {
          "from": "svc",
          "to": "a",
          "label": "debit 300 → 700",
          "kind": "ok",
          "note": "Balance is checked and debited (BigDecimal, never double).",
          "vars": {
            "A": "₹700"
          }
        },
        {
          "from": "svc",
          "to": "b",
          "label": "credit 300 → 500",
          "kind": "ok",
          "note": "Credit inside the same locked section.",
          "vars": {
            "B": "₹500"
          }
        },
        {
          "from": "svc",
          "to": "txn",
          "label": "record both entries",
          "kind": "ok",
          "note": "Two entries that sum to zero, for history and audits.",
          "vars": {
            "Entries": "2 (sum 0)"
          }
        }
      ]
    }
  ]
};
