FLOWS["api-design/idempotency"] = {
  "title": "Ravi's payment, a network drop, and no double charge",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "Pay ₹598",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "api",
      "label": "Payments API",
      "sub": "idem check",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "st",
      "label": "Idem Store",
      "sub": "Redis / DB",
      "icon": "⚡",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "pg",
      "label": "UPI / card gateway",
      "sub": "charges card",
      "icon": "💳",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Timeout and retry",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "POST /payments (key 7f3a)",
          "note": "Ravi taps Pay. The app makes a unique key for this attempt.",
          "vars": {
            "Charged": "₹0",
            "Key": "7f3a"
          }
        },
        {
          "from": "api",
          "to": "pg",
          "label": "charge ₹598",
          "note": "The money is taken. The response is saved under key 7f3a.",
          "vars": {
            "Charged": "₹598"
          }
        },
        {
          "from": "api",
          "to": "c",
          "label": "connection drops",
          "note": "Ravi enters a lift and never sees the success screen.",
          "kind": "warn"
        },
        {
          "from": "c",
          "to": "api",
          "label": "retry, same key 7f3a",
          "note": "The app retries automatically with the same key."
        },
        {
          "from": "api",
          "to": "st",
          "label": "key exists",
          "note": "The saved response is returned. No second charge. Ravi sees \"Paid\".",
          "kind": "ok",
          "vars": {
            "Charged": "₹598 (once)"
          }
        }
      ]
    }
  ]
};
