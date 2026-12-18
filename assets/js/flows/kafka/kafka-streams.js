FLOWS["kafka/kafka-streams"] = {
  "title": "Stream-table join + windowed aggregate with a state store",
  "nodes": [
    {
      "id": "orders",
      "label": "orders",
      "sub": "KStream",
      "icon": "📜",
      "x": 110,
      "y": 120
    },
    {
      "id": "cust",
      "label": "customers",
      "sub": "KTable",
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
      "sub": "output topic",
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
          "label": "latest customer per key",
          "note": "A KTable holds the current value per key."
        },
        {
          "from": "orders",
          "to": "join",
          "label": "PAID order (cust 42)",
          "note": "Each order event is enriched with the customer's tier."
        },
        {
          "from": "join",
          "to": "agg",
          "label": "gold, ₹499",
          "note": "Re-keyed by tier (repartition topic) and grouped."
        },
        {
          "from": "agg",
          "to": "store",
          "label": "update window sum",
          "note": "State lives in a local RocksDB store, backed by a changelog topic."
        },
        {
          "from": "agg",
          "to": "out",
          "label": "gold 12:01 → ₹18,450",
          "kind": "ok",
          "note": "Results stream to an output topic."
        }
      ]
    },
    {
      "name": "Instance failover",
      "steps": [
        {
          "at": "agg",
          "label": "instance crashes",
          "kind": "err",
          "note": "Instance crashes"
        },
        {
          "from": "store",
          "to": "agg",
          "label": "replay changelog on new instance",
          "kind": "warn",
          "note": "Its tasks move to another instance, which rebuilds state from the changelog."
        },
        {
          "from": "agg",
          "to": "out",
          "label": "continue exactly-once",
          "kind": "ok",
          "note": "Exactly_once_v2 ties state, output and offsets together."
        }
      ]
    }
  ]
};
