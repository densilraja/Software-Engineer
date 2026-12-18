FLOWS["microservices/config-secrets"] = {
  "title": "Startup config, a live refresh and a dynamic DB credential",
  "nodes": [
    {
      "id": "git",
      "label": "Config repo (git)",
      "sub": "order-service-prod.yml",
      "icon": "📁",
      "w": 200,
      "x": 130,
      "y": 90
    },
    {
      "id": "cfg",
      "label": "Config Server",
      "sub": "Spring Cloud Config",
      "icon": "🗂️",
      "w": 180,
      "x": 450,
      "y": 90
    },
    {
      "id": "svc",
      "label": "order-service pod",
      "sub": "@RefreshScope",
      "icon": "🛒",
      "w": 180,
      "x": 450,
      "y": 300
    },
    {
      "id": "bus",
      "label": "Spring Cloud Bus",
      "sub": "refresh event",
      "icon": "📣",
      "w": 170,
      "x": 130,
      "y": 300
    },
    {
      "id": "vault",
      "label": "Vault",
      "sub": "database secrets engine",
      "icon": "🔐",
      "w": 190,
      "x": 820,
      "y": 300
    },
    {
      "id": "db",
      "label": "PostgreSQL",
      "sub": "user v-order-7f3a",
      "icon": "🐘",
      "w": 170,
      "x": 820,
      "y": 460
    }
  ],
  "scenarios": [
    {
      "name": "Startup",
      "steps": [
        {
          "from": "svc",
          "to": "cfg",
          "label": "GET /order-service/prod",
          "note": "On boot the service imports its config."
        },
        {
          "from": "cfg",
          "to": "git",
          "label": "read files",
          "note": "Config is versioned and reviewed like code."
        },
        {
          "from": "cfg",
          "to": "svc",
          "label": "properties",
          "kind": "ok",
          "note": "Shared defaults merged with service- and profile-specific files."
        },
        {
          "from": "svc",
          "to": "vault",
          "label": "login with K8s service account",
          "note": "No static password in the image or env."
        },
        {
          "from": "vault",
          "to": "db",
          "label": "CREATE ROLE v-order-7f3a (TTL 1h)",
          "note": "Dynamic secret: a fresh DB user just for this pod."
        },
        {
          "from": "vault",
          "to": "svc",
          "label": "username/password + lease",
          "kind": "ok",
          "note": "Renewed while the pod runs, revoked when it stops."
        }
      ]
    },
    {
      "name": "Live refresh",
      "steps": [
        {
          "at": "git",
          "label": "commit: discount.max = 25",
          "note": "An operator changes a value."
        },
        {
          "from": "bus",
          "to": "svc",
          "label": "RefreshRemoteApplicationEvent",
          "note": "The bus broadcasts to all instances."
        },
        {
          "from": "svc",
          "to": "cfg",
          "label": "re-fetch config",
          "note": "@RefreshScope beans are rebuilt with new values."
        },
        {
          "at": "svc",
          "label": "discount.max = 25 without restart",
          "kind": "ok",
          "note": "No redeploy needed."
        }
      ]
    }
  ]
};
