FLOWS["spring-cloud/config-server"] = {
  "title": "Central config in Git, served to every service",
  "nodes": [
    {
      "id": "git",
      "label": "Git repo",
      "sub": "config files",
      "icon": "📁",
      "x": 120,
      "y": 260
    },
    {
      "id": "cs",
      "label": "Config Server",
      "sub": ":8888",
      "icon": "⚙️",
      "x": 380,
      "y": 260
    },
    {
      "id": "a",
      "label": "order-service",
      "sub": "profile prod",
      "icon": "🧾",
      "x": 680,
      "y": 120
    },
    {
      "id": "b",
      "label": "order-service",
      "sub": "instance 2",
      "icon": "🧾",
      "x": 680,
      "y": 400
    },
    {
      "id": "bus",
      "label": "Cloud Bus",
      "sub": "Kafka/RabbitMQ",
      "icon": "📨",
      "x": 900,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Startup",
      "steps": [
        {
          "from": "a",
          "to": "cs",
          "label": "GET /order-service/prod",
          "note": "On startup the service asks for its own name and active profile."
        },
        {
          "from": "cs",
          "to": "git",
          "label": "read files",
          "note": "The server reads application.yml, order-service.yml and order-service-prod.yml from Git."
        },
        {
          "from": "cs",
          "to": "a",
          "label": "merged properties",
          "kind": "ok",
          "note": "The more specific file wins. The service starts with these values."
        }
      ]
    },
    {
      "name": "Change a value at runtime",
      "steps": [
        {
          "at": "git",
          "label": "commit: timeout=3s",
          "note": "Someone changes a timeout and pushes to Git."
        },
        {
          "from": "a",
          "to": "cs",
          "label": "POST /actuator/busrefresh",
          "note": "A refresh is triggered once."
        },
        {
          "from": "cs",
          "to": "bus",
          "label": "RefreshRemoteApplicationEvent",
          "note": "Spring Cloud Bus broadcasts the refresh to all instances."
        },
        {
          "from": "bus",
          "to": "b",
          "label": "refresh",
          "kind": "ok",
          "note": "Beans marked @RefreshScope and @ConfigurationProperties pick up the new value without a restart."
        }
      ]
    }
  ]
};
