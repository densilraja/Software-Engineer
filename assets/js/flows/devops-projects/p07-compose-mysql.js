FLOWS["devops-projects/p07-compose-mysql"] = {
  "title": "docker compose up",
  "nodes": [
    {
      "id": "cmp",
      "label": "docker compose",
      "sub": "up -d",
      "icon": "🧩",
      "x": 140,
      "y": 260
    },
    {
      "id": "net",
      "label": "Project network",
      "sub": "DNS by name",
      "icon": "🕸️",
      "x": 400,
      "y": 260
    },
    {
      "id": "db",
      "label": "db",
      "sub": "mysql:8.4",
      "icon": "🗄️",
      "x": 660,
      "y": 120
    },
    {
      "id": "vol",
      "label": "dbdata",
      "sub": "volume",
      "icon": "💾",
      "x": 880,
      "y": 120
    },
    {
      "id": "app",
      "label": "app",
      "sub": "Spring Boot",
      "icon": "🍃",
      "x": 660,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Start in order",
      "steps": [
        {
          "from": "cmp",
          "to": "net",
          "label": "create network",
          "note": "Services join one private network."
        },
        {
          "from": "cmp",
          "to": "db",
          "label": "start db",
          "note": "MySQL starts with its data on the named volume."
        },
        {
          "from": "db",
          "to": "vol",
          "label": "persist",
          "note": "Data survives container restarts.",
          "kind": "ok"
        },
        {
          "from": "cmp",
          "to": "app",
          "label": "wait for healthy",
          "note": "The app starts only after the db health check passes."
        },
        {
          "from": "app",
          "to": "db",
          "label": "jdbc:mysql://db:3306",
          "note": "The app reaches MySQL by service name.",
          "kind": "ok",
          "code": "docker compose up -d --build",
          "lang": "bash"
        }
      ]
    }
  ]
};
