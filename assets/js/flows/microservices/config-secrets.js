FLOWS["microservices/config-secrets"] = {
  "title": "Changing the max discount during a sale without a redeploy",
  "nodes": [
    {
      "id": "git",
      "label": "Config repo",
      "sub": "git",
      "icon": "📁",
      "x": 120,
      "y": 120
    },
    {
      "id": "cfg",
      "label": "Config Server",
      "sub": "Spring Cloud",
      "icon": "⚙️",
      "x": 380,
      "y": 120
    },
    {
      "id": "svc",
      "label": "order-service pods",
      "sub": "x12",
      "icon": "🧾",
      "x": 640,
      "y": 260
    },
    {
      "id": "bus",
      "label": "Spring Cloud Bus",
      "sub": "Kafka",
      "icon": "📣",
      "x": 380,
      "y": 400
    },
    {
      "id": "vault",
      "label": "Vault",
      "sub": "secrets",
      "icon": "🔐",
      "x": 880,
      "y": 100
    },
    {
      "id": "db",
      "label": "orders DB",
      "sub": "MySQL",
      "icon": "🗄️",
      "x": 880,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Pod starts",
      "steps": [
        {
          "from": "svc",
          "to": "cfg",
          "label": "GET /order-service/prod",
          "note": "A new order-service pod starts and asks for its settings.",
          "vars": {
            "max_discount": "20%",
            "DB_user": "none"
          }
        },
        {
          "from": "cfg",
          "to": "git",
          "label": "read order-service-prod.yml",
          "note": "Settings live in git, reviewed like code."
        },
        {
          "from": "cfg",
          "to": "svc",
          "label": "properties",
          "note": "The pod gets max_discount 20 percent and other settings."
        },
        {
          "from": "svc",
          "to": "vault",
          "label": "login with Kubernetes account",
          "note": "It asks Vault for a database password. There is no password in the image or in env files."
        },
        {
          "from": "vault",
          "to": "db",
          "label": "create user v-order-7f3a, 1 hour",
          "note": "Vault creates a fresh DB user just for this pod.",
          "vars": {
            "DB_user": "v-order-7f3a (1h)"
          }
        },
        {
          "from": "vault",
          "to": "svc",
          "label": "username + password",
          "note": "The pod connects. When it stops, the user is revoked.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Flash sale at 9 PM",
      "steps": [
        {
          "at": "git",
          "label": "commit: max_discount 30%",
          "note": "Marketing starts a 9 PM flash sale. An engineer changes one line in git.",
          "vars": {
            "max_discount": "30% (in git)"
          }
        },
        {
          "from": "bus",
          "to": "svc",
          "label": "refresh event to all 12 pods",
          "note": "One message tells every pod to reload."
        },
        {
          "from": "svc",
          "to": "cfg",
          "label": "fetch new config",
          "note": "@RefreshScope beans rebuild with the new value."
        },
        {
          "at": "svc",
          "label": "max_discount = 30%, no restart",
          "note": "Coupons give 30 percent off within seconds. No redeploy, no downtime.",
          "kind": "ok",
          "vars": {
            "max_discount": "30% (live)"
          }
        }
      ]
    }
  ]
};
