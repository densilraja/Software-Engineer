FLOWS["docker/compose"] = {
  "title": "One command starts the whole food app on a laptop",
  "nodes": [
    {
      "id": "dev",
      "label": "docker compose up -d",
      "sub": "compose.yaml",
      "icon": "⌨️",
      "w": 200,
      "x": 130,
      "y": 250
    },
    {
      "id": "net",
      "label": "Project network",
      "sub": "shop_default",
      "icon": "🕸️",
      "w": 170,
      "x": 430,
      "y": 80
    },
    {
      "id": "db",
      "label": "db (postgres)",
      "sub": "healthcheck",
      "icon": "🐘",
      "w": 160,
      "x": 430,
      "y": 250
    },
    {
      "id": "redis",
      "label": "redis",
      "sub": "",
      "icon": "⚡",
      "x": 430,
      "y": 420
    },
    {
      "id": "orders",
      "label": "orders (Spring)",
      "sub": "waits for db healthy",
      "icon": "🛒",
      "w": 180,
      "x": 780,
      "y": 250
    },
    {
      "id": "vol",
      "label": "Volume pgdata",
      "sub": "persists",
      "icon": "💾",
      "w": 160,
      "x": 780,
      "y": 440
    },
    {
      "id": "browser",
      "label": "Browser",
      "sub": "localhost:8080",
      "icon": "🧑‍💻",
      "w": 160,
      "x": 780,
      "y": 80
    }
  ],
  "scenarios": [
    {
      "name": "Up",
      "steps": [
        {
          "from": "dev",
          "to": "net",
          "label": "create network",
          "note": "A new developer clones the repo and runs docker compose up -d.",
          "vars": {
            "Services_up": "0"
          }
        },
        {
          "from": "dev",
          "to": "db",
          "label": "start db",
          "note": "The database starts first.",
          "vars": {
            "Services_up": "1"
          }
        },
        {
          "from": "db",
          "to": "vol",
          "label": "mount data volume",
          "note": "Data survives compose down (unless -v)."
        },
        {
          "from": "dev",
          "to": "redis",
          "label": "start redis",
          "note": "In parallel.",
          "vars": {
            "Services_up": "2"
          }
        },
        {
          "at": "db",
          "label": "ready check passes",
          "note": "depends_on condition: service_healthy waits for this."
        },
        {
          "from": "dev",
          "to": "orders",
          "label": "start order-service",
          "note": "Built from the local Dockerfile.",
          "vars": {
            "Services_up": "3"
          }
        },
        {
          "from": "orders",
          "to": "db",
          "label": "jdbc via service name db",
          "note": "Names are hostnames on the compose network."
        },
        {
          "from": "browser",
          "to": "orders",
          "label": "localhost:8080",
          "note": "The app is running in about a minute, no local DB install needed.",
          "kind": "ok"
        }
      ]
    }
  ]
};
