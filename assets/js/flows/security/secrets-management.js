FLOWS["security/secrets-management"] = {
  "title": "Runtime secret injection",
  "nodes": [
    {
      "id": "pod",
      "label": "App Pod",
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
      "name": "Boot & fetch",
      "steps": [
        {
          "from": "pod",
          "to": "sm",
          "label": "auth via IAM",
          "note": "Pod proves its identity without any static password."
        },
        {
          "from": "sm",
          "to": "pod",
          "label": "DB password",
          "kind": "ok",
          "note": "Secret is injected into memory/tmpfs and access is audited."
        },
        {
          "from": "pod",
          "to": "db",
          "label": "connect",
          "kind": "ok",
          "note": "App connects cleanly using rotated credentials."
        }
      ]
    }
  ]
};
