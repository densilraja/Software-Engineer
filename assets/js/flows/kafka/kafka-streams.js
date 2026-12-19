FLOWS["kafka/kafka-streams"] = {
  "title": "Live dashboard: food revenue per minute by customer tier",
  "nodes": [
    {
      "id": "orders",
      "label": "order-events",
      "sub": "PAID orders",
      "icon": "📜",
      "x": 110,
      "y": 120
    },
    {
      "id": "cust",
      "label": "customers",
      "sub": "tier table",
      "icon": "📒",
      "x": 110,
      "y": 380
    },
    {
      "id": "join",
      "label": "join",
      "sub": "add tier",
      "icon": "🔗",
      "x": 380,
      "y": 250
    },
    {
      "id": "agg",
      "label": "1-min window sum",
      "sub": "by tier",
      "icon": "🪟",
      "w": 170,
      "x": 620,
      "y": 250
    },
    {
      "id": "store",
      "label": "RocksDB store",
      "sub": "+ changelog topic",
      "icon": "💾",
      "w": 170,
      "x": 620,
      "y": 430
    },
    {
      "id": "out",
      "label": "revenue-per-minute",
      "sub": "dashboard",
      "icon": "📤",
      "w": 190,
      "x": 880,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Process",
      "steps": [
        {
          "from": "cust",
          "to": "join",
          "label": "latest tier per customer",
          "note": "A KTable keeps each customer's current tier. Ravi is Gold.",
          "vars": {
            "Window": "21:01",
            "Gold_revenue": "₹17,852"
          }
        },
        {
          "from": "orders",
          "to": "join",
          "label": "PAID ₹598 (Ravi)",
          "note": "Ravi's paid order arrives."
        },
        {
          "from": "join",
          "to": "agg",
          "label": "Gold, ₹598",
          "note": "The order is enriched with his tier and grouped by tier."
        },
        {
          "from": "agg",
          "to": "store",
          "label": "add to 21:01 window",
          "note": "The running sum lives in a local RocksDB store, backed up to a changelog topic.",
          "vars": {
            "Gold_revenue": "₹18,450"
          }
        },
        {
          "from": "agg",
          "to": "out",
          "label": "Gold 21:01 = ₹18,450",
          "note": "The ops dashboard updates every few seconds.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Instance failover",
      "steps": [
        {
          "at": "agg",
          "label": "instance crashes",
          "note": "The pod running these tasks dies.",
          "kind": "err"
        },
        {
          "from": "store",
          "to": "agg",
          "label": "rebuild state from changelog",
          "note": "Another instance takes over and restores the running sums from the changelog topic."
        },
        {
          "from": "agg",
          "to": "out",
          "label": "continue, no double counting",
          "note": "exactly_once_v2 ties state, output and offsets together, so ₹598 is counted once.",
          "kind": "ok"
        }
      ]
    }
  ]
};
