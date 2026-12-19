FLOWS["rabbitmq/dead-letter-retry"] = {
  "title": "A broken payment message: retry, then park it for a human",
  "nodes": [
    {
      "id": "q",
      "label": "payments queue",
      "sub": "x-dead-letter-exchange",
      "icon": "📬",
      "x": 140,
      "y": 260,
      "w": 170
    },
    {
      "id": "c",
      "label": "payment consumer",
      "sub": "3 attempts",
      "icon": "💳",
      "x": 420,
      "y": 260,
      "w": 160
    },
    {
      "id": "retry",
      "label": "retry queue",
      "sub": "TTL 10s",
      "icon": "⏳",
      "x": 420,
      "y": 90
    },
    {
      "id": "dlx",
      "label": "dead-letter exchange",
      "sub": "payments.dlx",
      "icon": "🪦",
      "x": 700,
      "y": 260,
      "w": 180
    },
    {
      "id": "dlq",
      "label": "payments.dlq",
      "sub": "parked",
      "icon": "📥",
      "x": 700,
      "y": 440
    },
    {
      "id": "ops",
      "label": "On-call",
      "sub": "alert + replay",
      "icon": "🧑‍💻",
      "x": 910,
      "y": 440,
      "w": 120
    }
  ],
  "scenarios": [
    {
      "name": "Poison message",
      "steps": [
        {
          "from": "q",
          "to": "c",
          "label": "deliver order #48299",
          "note": "A message has an amount of \"abc\" because of a bug in an old app version.",
          "vars": {
            "Attempt": "1",
            "In_DLQ": "no"
          }
        },
        {
          "from": "c",
          "to": "retry",
          "label": "reject, to retry queue",
          "note": "Instead of requeueing at once (a tight loop that burns CPU), it goes to a retry queue with a 30 s TTL."
        },
        {
          "from": "retry",
          "to": "q",
          "label": "TTL expired, try again",
          "note": "After 30 seconds it comes back.",
          "vars": {
            "Attempt": "3"
          }
        },
        {
          "from": "c",
          "to": "dlx",
          "label": "attempt 3 failed",
          "note": "Still broken, so the consumer rejects it with requeue=false.",
          "kind": "err"
        },
        {
          "from": "dlx",
          "to": "dlq",
          "label": "parked with x-death headers",
          "note": "It lands in the dead letter queue with the reason and count. Other payments keep flowing.",
          "vars": {
            "In_DLQ": "yes"
          }
        },
        {
          "from": "dlq",
          "to": "ops",
          "label": "alert: DLQ not empty",
          "note": "The on call engineer sees it, fixes the data and replays it.",
          "kind": "ok"
        }
      ]
    }
  ]
};
