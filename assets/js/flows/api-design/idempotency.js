FLOWS["api-design/idempotency"] = {
  "title": "Retrying a payment safely",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "key=uuid-1",
      "icon": "💻",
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
      "label": "Card Gateway",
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
      "name": "Timeout + retry",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "POST charge (uuid-1)",
          "note": "First attempt."
        },
        {
          "from": "api",
          "to": "pg",
          "label": "charge $50",
          "kind": "ok",
          "note": "Card is charged $50; response saved under uuid-1."
        },
        {
          "from": "api",
          "to": "c",
          "label": "network drop!",
          "kind": "err",
          "note": "Client never sees the 200 OK."
        },
        {
          "from": "c",
          "to": "api",
          "label": "retry (uuid-1)",
          "note": "Client retries with the SAME key."
        },
        {
          "from": "api",
          "to": "st",
          "label": "key exists!",
          "kind": "ok",
          "note": "Cached 200 OK returned immediately — no double charge!"
        }
      ]
    }
  ]
};
