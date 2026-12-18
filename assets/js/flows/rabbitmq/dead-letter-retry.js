FLOWS["rabbitmq/dead-letter-retry"] = {
  "title": "Retry with delay, then park in a dead-letter queue",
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
          "label": "deliver",
          "note": "A message arrives that the consumer can't process (bad data or a down dependency)."
        },
        {
          "from": "c",
          "to": "retry",
          "label": "reject → retry",
          "kind": "warn",
          "note": "Instead of requeueing immediately (a tight loop), it goes to a retry queue with a TTL."
        },
        {
          "from": "retry",
          "to": "q",
          "label": "TTL expired",
          "note": "When the TTL expires, the retry queue dead-letters it back to the main queue for another attempt."
        },
        {
          "from": "c",
          "to": "dlx",
          "label": "attempt 3 failed",
          "kind": "err",
          "note": "After the last attempt the consumer rejects with requeue=false."
        },
        {
          "from": "dlx",
          "to": "dlq",
          "label": "x-death headers",
          "note": "The broker routes it to the DLQ with headers showing why and how many times it died."
        },
        {
          "from": "dlq",
          "to": "ops",
          "label": "alert on depth > 0",
          "kind": "ok",
          "note": "Someone inspects it, fixes the cause and replays it with the shovel plugin or a small script."
        }
      ]
    }
  ]
};
