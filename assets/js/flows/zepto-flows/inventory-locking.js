FLOWS["zepto-flows/inventory-locking"] = {
  "title": "12 buyers, 5 units",
  "nodes": [
    {
      "id": "a",
      "label": "Buyer A",
      "sub": "wants 2",
      "icon": "🧑",
      "x": 100,
      "y": 90
    },
    {
      "id": "b",
      "label": "Buyer B",
      "sub": "wants 3",
      "icon": "👩",
      "x": 100,
      "y": 260
    },
    {
      "id": "c",
      "label": "Buyer C",
      "sub": "wants 1",
      "icon": "🧔",
      "x": 100,
      "y": 430
    },
    {
      "id": "tx",
      "label": "Order transaction",
      "sub": "lock in id order",
      "icon": "⚙️",
      "x": 400,
      "y": 260,
      "w": 180
    },
    {
      "id": "row",
      "label": "inventory row",
      "sub": "total 5",
      "icon": "📦",
      "x": 700,
      "y": 260
    },
    {
      "id": "exp",
      "label": "Expiry job",
      "sub": "every minute",
      "icon": "⏰",
      "x": 700,
      "y": 430
    },
    {
      "id": "pay",
      "label": "Payment",
      "sub": "success",
      "icon": "💳",
      "x": 700,
      "y": 90
    }
  ],
  "scenarios": [
    {
      "name": "The race",
      "steps": [
        {
          "from": "a",
          "to": "tx",
          "label": "place order",
          "note": "A's transaction gets the row lock first."
        },
        {
          "from": "tx",
          "to": "row",
          "label": "reserve 2 (avail 5 -> 3)",
          "note": "FOR UPDATE succeeds; reserved goes to 2. Others wait.",
          "kind": "ok"
        },
        {
          "from": "b",
          "to": "tx",
          "label": "place order",
          "note": "B was waiting on the lock; it gets it when A commits."
        },
        {
          "from": "tx",
          "to": "row",
          "label": "reserve 3 (avail 3 -> 0)",
          "note": "Enough left for B; reserved goes to 5.",
          "kind": "ok"
        },
        {
          "from": "c",
          "to": "tx",
          "label": "place order",
          "note": "C gets the lock next."
        },
        {
          "from": "tx",
          "to": "row",
          "label": "avail 0 < 1",
          "note": "Not enough stock.",
          "kind": "err"
        },
        {
          "from": "tx",
          "to": "c",
          "label": "422 INSUFFICIENT_STOCK",
          "note": "C's transaction rolls back cleanly.",
          "kind": "warn"
        }
      ]
    },
    {
      "name": "What happens next",
      "steps": [
        {
          "from": "pay",
          "to": "row",
          "label": "A paid: commit 2",
          "note": "reserved 5 -> 3, total 5 -> 3. The sale is final.",
          "kind": "ok"
        },
        {
          "from": "exp",
          "to": "row",
          "label": "B expired: release 3",
          "note": "B never paid; reserved 3 -> 0, so 3 units are back on sale.",
          "kind": "ok"
        }
      ]
    }
  ]
};
