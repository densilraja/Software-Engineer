FLOWS["devsecops/hashicorp-vault"] = {
  "title": "Vault generating dynamic Postgres creds for a pod",
  "nodes": [
    {
      "id": "pod",
      "label": "order-pod",
      "sub": "ServiceAccount JWT",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 260
    },
    {
      "id": "v",
      "label": "Vault",
      "sub": "DB secrets engine",
      "icon": "🔐",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "pg",
      "label": "PostgreSQL",
      "sub": "CREATE USER",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Dynamic DB lease",
      "steps": [
        {
          "from": "pod",
          "to": "v",
          "label": "K8s JWT auth",
          "note": "Pod proves its identity to Vault with its ServiceAccount token.",
          "vars": {
            "Static_Pass": "None"
          }
        },
        {
          "from": "v",
          "to": "pg",
          "label": "CREATE USER tmp_9f",
          "note": "Vault creates a temporary Postgres user with 1h TTL.",
          "vars": {
            "Lease_TTL": "1h"
          }
        },
        {
          "from": "v",
          "to": "pod",
          "label": "tmp_9f + pass",
          "kind": "ok",
          "note": "Pod connects to Postgres; user is auto-dropped when lease ends.",
          "vars": {
            "Status": "Connected"
          }
        }
      ]
    }
  ]
};
