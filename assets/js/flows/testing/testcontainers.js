FLOWS["testing/testcontainers"] = {
  "title": "Testcontainers lifecycle",
  "nodes": [
    {
      "id": "ju",
      "label": "JUnit 5",
      "sub": "@Testcontainers",
      "icon": "🧪",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "dk",
      "label": "Docker",
      "sub": "starts image",
      "icon": "🐳",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "pg",
      "label": "Postgres:16",
      "sub": "random port",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "ry",
      "label": "Ryuk",
      "sub": "auto cleanup",
      "icon": "🧹",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Run & destroy",
      "steps": [
        {
          "from": "ju",
          "to": "dk",
          "label": "start container",
          "note": "JUnit asks Docker to pull/start postgres:16-alpine on a random port.",
          "vars": {
            "Container": "starting"
          }
        },
        {
          "from": "dk",
          "to": "pg",
          "label": "ready (54321)",
          "kind": "ok",
          "note": "Container passes its health wait strategy.",
          "vars": {
            "Port": "54321"
          }
        },
        {
          "from": "ju",
          "to": "pg",
          "label": "Flyway + SQL test",
          "note": "Real migrations and repository tests run against Postgres.",
          "vars": {
            "Migrations": "V1 to V4",
            "Tests": "passed"
          }
        },
        {
          "from": "ry",
          "to": "pg",
          "label": "stop & remove",
          "kind": "ok",
          "note": "After the JVM exits, Ryuk guarantees the container is deleted.",
          "vars": {
            "Container": "removed"
          }
        }
      ]
    }
  ]
};
