FLOWS["rate-limiting/leaky-bucket"] = {
  "title": "Leaky bucket: queue fills, drains at a constant rate",
  "nodes": [
    {
      "id": "client",
      "label": "Bursty traffic",
      "sub": "8 requests at once",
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
      "label": "Fragile downstream",
      "sub": "max 10 TPS",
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
          "label": "8 arrive",
          "note": "A burst hits the bucket."
        },
        {
          "from": "queue",
          "to": "drop",
          "label": "3 overflow",
          "kind": "err",
          "note": "Only 5 fit; extra requests are rejected."
        },
        {
          "from": "queue",
          "to": "leak",
          "label": "dequeue one",
          "note": "A worker takes one request every 100 ms."
        },
        {
          "from": "leak",
          "to": "down",
          "label": "steady 10/s",
          "kind": "ok",
          "note": "The downstream sees a perfectly smooth rate."
        },
        {
          "at": "queue",
          "label": "waiting adds latency",
          "kind": "warn",
          "note": "Requests at the back of the queue wait up to 500 ms."
        }
      ]
    }
  ]
};
