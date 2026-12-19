FLOWS["azure/entra-rbac"] = {
  "title": "App reads a secret",
  "nodes": [
    {
      "id": "app",
      "label": "App Service",
      "sub": "managed identity",
      "icon": "🍃",
      "x": 140,
      "y": 260
    },
    {
      "id": "entra",
      "label": "Entra ID",
      "sub": "issues token",
      "icon": "🪪",
      "x": 400,
      "y": 100
    },
    {
      "id": "rbac",
      "label": "RBAC",
      "sub": "Secrets User",
      "icon": "📋",
      "x": 400,
      "y": 420
    },
    {
      "id": "kv",
      "label": "Key Vault",
      "sub": "db-password",
      "icon": "🔐",
      "x": 680,
      "y": 260
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "connect",
      "icon": "🗄️",
      "x": 900,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Startup",
      "steps": [
        {
          "from": "app",
          "to": "entra",
          "label": "token request",
          "note": "The app asks for a token as its managed identity.",
          "vars": {
            "Identity": "managed"
          }
        },
        {
          "from": "app",
          "to": "kv",
          "label": "get secret",
          "note": "It calls Key Vault with the token.",
          "vars": {
            "Asked": "db-password"
          }
        },
        {
          "from": "kv",
          "to": "rbac",
          "label": "check role",
          "note": "Key Vault checks the identity has Key Vault Secrets User on this vault.",
          "kind": "ok",
          "vars": {
            "Role": "Key Vault Secrets User"
          }
        },
        {
          "from": "app",
          "to": "db",
          "label": "connect",
          "note": "The app uses the secret; no password lives in code or settings.",
          "kind": "ok",
          "code": "az keyvault secret show --vault-name kv-shop-demo -n db-password",
          "lang": "bash",
          "vars": {
            "Passwords_in_code": "0"
          }
        }
      ]
    }
  ]
};
