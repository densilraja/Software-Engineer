FLOWS["kafka/delivery-semantics"] = {
  "title": "Charging Ravi's order exactly once",
  "nodes": [
    {
      "id": "in",
      "label": "order-events",
      "icon": "📜",
      "x": 110,
      "y": 250,
      "sub": "topic"
    },
    {
      "id": "app",
      "label": "payment-service",
      "sub": "consumer",
      "icon": "☕",
      "w": 180,
      "x": 400,
      "y": 250
    },
    {
      "id": "off",
      "label": "Offsets",
      "sub": "__consumer_offsets",
      "icon": "🔖",
      "w": 170,
      "x": 400,
      "y": 440
    },
    {
      "id": "out",
      "label": "payments topic",
      "icon": "📜",
      "x": 760,
      "y": 120
    },
    {
      "id": "db",
      "label": "processed_events",
      "sub": "dedupe table",
      "icon": "🗄️",
      "w": 180,
      "x": 760,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "At most once",
      "steps": [
        {
          "from": "in",
          "to": "app",
          "label": "poll OrderPlaced #48213",
          "note": "payment-service reads Ravi's order.",
          "vars": {
            "Charged": "no",
            "Offset_committed": "no"
          }
        },
        {
          "from": "app",
          "to": "off",
          "label": "commit first",
          "note": "It saves \"done\" before charging.",
          "vars": {
            "Offset_committed": "yes"
          }
        },
        {
          "at": "app",
          "label": "crash",
          "note": "The pod restarts before charging. On restart it starts after #48213. Ravi gets free biryani and the restaurant is never paid.",
          "kind": "err"
        }
      ]
    },
    {
      "name": "Exactly once (Kafka transactions)",
      "steps": [
        {
          "from": "in",
          "to": "app",
          "label": "poll OrderPlaced #48213",
          "note": "Same event.",
          "vars": {
            "Charged": "no",
            "Offset_committed": "no"
          }
        },
        {
          "from": "app",
          "to": "out",
          "label": "PaymentDone (in a transaction)",
          "note": "The result event is written inside a Kafka transaction."
        },
        {
          "from": "app",
          "to": "off",
          "label": "offsets in the same transaction",
          "note": "The consumer offset joins that transaction."
        },
        {
          "from": "app",
          "to": "out",
          "label": "commitTransaction",
          "note": "Result and offset commit together, or not at all. This works for Kafka to Kafka only.",
          "kind": "ok",
          "vars": {
            "Charged": "yes once",
            "Offset_committed": "yes"
          }
        }
      ]
    },
    {
      "name": "At least once + idempotent (what most teams do)",
      "steps": [
        {
          "from": "in",
          "to": "app",
          "label": "poll OrderPlaced #48213",
          "note": "Same event.",
          "vars": {
            "Charged": "no",
            "Offset_committed": "no"
          }
        },
        {
          "from": "app",
          "to": "db",
          "label": "charge + insert event id, one DB transaction",
          "note": "Charge Ravi and record \"event #48213 handled\" together.",
          "vars": {
            "Charged": "yes"
          }
        },
        {
          "at": "app",
          "label": "crash before offset commit",
          "note": "The pod dies before telling Kafka.",
          "kind": "warn"
        },
        {
          "from": "in",
          "to": "app",
          "label": "#48213 delivered again",
          "note": "After restart the same event comes back."
        },
        {
          "from": "app",
          "to": "db",
          "label": "duplicate key, skip",
          "note": "The dedupe row already exists, so Ravi is not charged twice.",
          "kind": "ok",
          "vars": {
            "Charged": "yes once"
          }
        }
      ]
    }
  ]
};
