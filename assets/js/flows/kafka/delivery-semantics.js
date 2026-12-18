FLOWS["kafka/delivery-semantics"] = {
  "title": "Where you commit decides lost vs duplicate; transactions make it atomic",
  "nodes": [
    {
      "id": "in",
      "label": "orders topic",
      "icon": "📜",
      "x": 110,
      "y": 250
    },
    {
      "id": "app",
      "label": "Payment service",
      "sub": "consumer + producer",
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
      "sub": "UNIQUE event_id",
      "icon": "🗄️",
      "w": 180,
      "x": 760,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "At-most-once",
      "steps": [
        {
          "from": "in",
          "to": "app",
          "label": "poll event 77",
          "note": "Poll event 77"
        },
        {
          "from": "app",
          "to": "off",
          "label": "commit first",
          "note": "Offset committed before processing…"
        },
        {
          "at": "app",
          "label": "crash",
          "kind": "err",
          "note": "…crash now and event 77 is never processed: lost."
        }
      ]
    },
    {
      "name": "Exactly-once (Kafka tx)",
      "steps": [
        {
          "from": "in",
          "to": "app",
          "label": "poll event 77",
          "note": "Poll event 77"
        },
        {
          "from": "app",
          "to": "out",
          "label": "send result (in tx)",
          "note": "BeginTransaction()"
        },
        {
          "from": "app",
          "to": "off",
          "label": "sendOffsetsToTransaction",
          "note": "Offsets are part of the same transaction."
        },
        {
          "from": "app",
          "to": "out",
          "label": "commitTransaction",
          "kind": "ok",
          "note": "Output and offsets commit atomically; read_committed consumers never see aborted data."
        }
      ]
    },
    {
      "name": "At-least-once + idempotent",
      "steps": [
        {
          "from": "in",
          "to": "app",
          "label": "poll event 77",
          "note": "Poll event 77"
        },
        {
          "from": "app",
          "to": "db",
          "label": "INSERT event 77 + charge",
          "note": "Process first (side effect + dedupe row in one DB tx)."
        },
        {
          "at": "app",
          "label": "crash before commit",
          "kind": "err",
          "note": "Crash before commit"
        },
        {
          "from": "in",
          "to": "app",
          "label": "event 77 again",
          "kind": "warn",
          "note": "Redelivered after restart."
        },
        {
          "from": "app",
          "to": "db",
          "label": "duplicate key → skip",
          "kind": "ok",
          "note": "Idempotent handler: no double charge."
        }
      ]
    }
  ]
};
