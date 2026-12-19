FLOWS["rate-limiting/leaky-bucket"] = {
  "title": "Sending SMS to the provider at a steady 10 per second",
  "nodes": [
    {
      "id": "client",
      "label": "Order bursts",
      "sub": "SMS to send",
      "icon": "🌊",
      "w": 170,
      "x": 120,
      "y": 250
    },
    {
      "id": "queue",
      "label": "Bucket (queue)",
      "sub": "capacity 5",
      "icon": "🪣",
      "w": 170,
      "x": 420,
      "y": 250
    },
    {
      "id": "drop",
      "label": "Dropped",
      "sub": "429 / overflow",
      "icon": "⛔",
      "x": 420,
      "y": 440
    },
    {
      "id": "leak",
      "label": "Leak",
      "sub": "1 every 100 ms",
      "icon": "💧",
      "x": 680,
      "y": 250
    },
    {
      "id": "down",
      "label": "SMS provider",
      "sub": "10/s max",
      "icon": "🏚️",
      "w": 180,
      "x": 880,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Shape traffic",
      "steps": [
        {
          "from": "client",
          "to": "queue",
          "label": "8 SMS arrive at once",
          "note": "A burst of orders at 8 PM.",
          "vars": {
            "In_bucket": "0",
            "Dropped": "0"
          }
        },
        {
          "from": "queue",
          "to": "drop",
          "label": "3 overflow",
          "note": "The bucket holds 5. The extra 3 are rejected and retried later.",
          "vars": {
            "In_bucket": "5",
            "Dropped": "3"
          }
        },
        {
          "from": "queue",
          "to": "leak",
          "label": "take one every 100 ms",
          "note": "A worker drains the bucket at a fixed pace."
        },
        {
          "from": "leak",
          "to": "down",
          "label": "steady 10 per second",
          "note": "The SMS provider never sees more than its contract allows, so it never blocks the account.",
          "kind": "ok"
        },
        {
          "at": "queue",
          "label": "waiting adds delay",
          "note": "The last SMS in the bucket waits up to 500 ms. Fine for an SMS.",
          "kind": "warn"
        }
      ]
    }
  ]
};
