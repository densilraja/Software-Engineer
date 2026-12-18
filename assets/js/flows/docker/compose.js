FLOWS["docker/compose"] = {
  "title": "docker compose up starting a Spring app with its dependencies",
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
          "note": "All services join one network with DNS by service name."
        },
        {
          "from": "dev",
          "to": "db",
          "label": "start db",
          "note": "Dependencies start first."
        },
        {
          "from": "db",
          "to": "vol",
          "label": "mount pgdata",
          "note": "Data survives compose down (unless -v)."
        },
        {
          "from": "dev",
          "to": "redis",
          "label": "start redis",
          "note": "Started in parallel."
        },
        {
          "at": "db",
          "label": "pg_isready ✓ → healthy",
          "kind": "ok",
          "note": "Depends_on: condition: service_healthy waits for this."
        },
        {
          "from": "dev",
          "to": "orders",
          "label": "start orders",
          "note": "Built from the local Dockerfile."
        },
        {
          "from": "orders",
          "to": "db",
          "label": "jdbc:postgresql://db:5432",
          "kind": "ok",
          "note": "Service names are hostnames."
        },
        {
          "from": "browser",
          "to": "orders",
          "label": "ports 8080:8080",
          "kind": "ok",
          "note": "Only the app is published to the host."
        }
      ]
    }
  ]
};
