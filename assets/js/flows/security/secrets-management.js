FLOWS["security/secrets-management"] = {
  "title": "order-service gets the payment gateway key at startup",
  "nodes": [
    {
      "id": "pod",
      "label": "order-service pod",
      "sub": "IAM role / OIDC",
      "icon": "📦",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "sm",
      "label": "Secrets Manager",
      "sub": "KMS encrypted",
      "icon": "🔐",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "rotated creds",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Boot and fetch",
      "steps": [
        {
          "from": "pod",
          "to": "sm",
          "label": "authenticate with IAM role",
          "note": "The pod proves who it is. No key in git, the image or env files.",
          "vars": {
            "Secret_on_disk": "no"
          }
        },
        {
          "from": "sm",
          "to": "pod",
          "label": "payment API key + DB password",
          "note": "The secret is delivered into memory and the access is audited."
        },
        {
          "from": "pod",
          "to": "db",
          "label": "connect",
          "note": "When the secret is rotated every 30 days, new pods get the new one automatically.",
          "kind": "ok"
        }
      ]
    }
  ]
};
