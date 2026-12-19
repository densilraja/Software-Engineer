FLOWS["azure/storage"] = {
  "title": "Backup to blob with identity",
  "nodes": [
    {
      "id": "vm",
      "label": "VM",
      "sub": "managed identity",
      "icon": "🖥️",
      "x": 140,
      "y": 260
    },
    {
      "id": "entra",
      "label": "Entra ID",
      "sub": "token",
      "icon": "🪪",
      "x": 400,
      "y": 100
    },
    {
      "id": "acct",
      "label": "Storage account",
      "sub": "stshop",
      "icon": "🏬",
      "x": 400,
      "y": 400
    },
    {
      "id": "hot",
      "label": "Hot / Cool",
      "sub": "recent",
      "icon": "📦",
      "x": 680,
      "y": 400
    },
    {
      "id": "arch",
      "label": "Archive",
      "sub": "old",
      "icon": "🧊",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Nightly upload",
      "steps": [
        {
          "from": "vm",
          "to": "entra",
          "label": "get token",
          "note": "The VM's managed identity asks Entra ID for a token. No keys on disk.",
          "vars": {
            "Token": "from managed identity"
          }
        },
        {
          "from": "vm",
          "to": "acct",
          "label": "upload blob",
          "note": "With the token and RBAC role, the upload is allowed.",
          "kind": "ok",
          "vars": {
            "Uploaded": "orders-2026-12-19.sql.gz"
          }
        },
        {
          "from": "acct",
          "to": "hot",
          "label": "stored",
          "note": "The blob lands in the Cool tier container.",
          "vars": {
            "Tier": "Cool"
          }
        },
        {
          "from": "hot",
          "to": "arch",
          "label": "lifecycle",
          "note": "After 90 days a rule moves it to Archive.",
          "kind": "ok",
          "code": "az login --identity\naz storage blob upload --account-name stshop -c backups -f db.sql.gz -n db.sql.gz --auth-mode login",
          "lang": "bash",
          "vars": {
            "After_90_days": "Archive"
          }
        }
      ]
    }
  ]
};
