FLOWS["gcp/pubsub-functions"] = {
  "title": "OrderPlaced fans out on GCP",
  "nodes": [
    {
      "id": "ord",
      "label": "Order service",
      "sub": "publish",
      "icon": "🧾",
      "x": 110,
      "y": 260
    },
    {
      "id": "topic",
      "label": "order-placed",
      "sub": "Pub/Sub topic",
      "icon": "📨",
      "x": 350,
      "y": 260
    },
    {
      "id": "mail",
      "label": "email-sub",
      "sub": "function",
      "icon": "📧",
      "x": 610,
      "y": 120
    },
    {
      "id": "an",
      "label": "analytics-sub",
      "sub": "BigQuery sink",
      "icon": "📊",
      "x": 610,
      "y": 400
    },
    {
      "id": "dlq",
      "label": "DLQ topic",
      "sub": "after 5 tries",
      "icon": "🧯",
      "x": 860,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Fan out",
      "steps": [
        {
          "from": "ord",
          "to": "topic",
          "label": "OrderPlaced 48213",
          "note": "One publish.",
          "vars": {
            "Order": "48213",
            "Total": "₹598"
          }
        },
        {
          "from": "topic",
          "to": "mail",
          "label": "deliver",
          "note": "Every subscription gets its own copy.",
          "vars": {
            "Subscriptions": "2"
          }
        },
        {
          "from": "topic",
          "to": "an",
          "label": "deliver",
          "note": "Analytics stores it for reports.",
          "kind": "ok",
          "vars": {
            "Analytics": "stored"
          }
        },
        {
          "from": "mail",
          "to": "dlq",
          "label": "mail server down",
          "note": "Not acked 5 times, so it moves to the DLQ.",
          "kind": "warn",
          "vars": {
            "Attempts": "5",
            "DLQ": "1 message"
          },
          "code": "gcloud pubsub subscriptions create email-sub --topic=order-placed \\\n  --dead-letter-topic=order-placed-dlq --max-delivery-attempts=5\ngcloud pubsub topics publish order-placed --message='{\"orderId\":48213}'",
          "lang": "bash"
        }
      ]
    }
  ]
};
