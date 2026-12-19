FLOWS["backend-patterns/webhooks"] = {
  "title": "Verifying & deduplicating a Razorpay payment webhook",
  "nodes": [
    {
      "id": "rz",
      "label": "Razorpay",
      "sub": "payment.captured",
      "icon": "💳",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "wh",
      "label": "Webhook API",
      "sub": "HMAC + timestamp",
      "icon": "🛡️",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "db",
      "label": "webhook_events",
      "sub": "UNIQUE(event_id)",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "q",
      "label": "Order Queue",
      "sub": "async fulfill",
      "icon": "📬",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Verified + deduped",
      "steps": [
        {
          "from": "rz",
          "to": "wh",
          "label": "POST + X-Sig",
          "note": "Razorpay sends signed payment.captured payload.",
          "vars": {
            "Sig": "Checking"
          }
        },
        {
          "at": "wh",
          "label": "HMAC OK (<5m)",
          "kind": "ok",
          "note": "Raw body signature matches and timestamp is fresh.",
          "vars": {
            "Sig": "Valid"
          }
        },
        {
          "from": "wh",
          "to": "db",
          "label": "INSERT event_id",
          "note": "Unique constraint stops duplicate retries from double-crediting.",
          "vars": {
            "Dedup": "Stored"
          }
        },
        {
          "from": "wh",
          "to": "q",
          "label": "enqueue + 200 OK",
          "kind": "ok",
          "note": "Returns 200 OK in 35ms; worker fulfills order asynchronously.",
          "vars": {
            "HTTP": "200 OK"
          }
        }
      ]
    }
  ]
};
