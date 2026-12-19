FLOWS["spring-cloud/config-server"] = {
  "title": "Changing the payment timeout for all order-service pods",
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
          "note": "The pod asks for its settings by name and profile.",
          "vars": {
            "payment_timeout": "2s"
          }
        },
        {
          "from": "cs",
          "to": "git",
          "label": "read files",
          "note": "application.yml, order-service.yml and order-service-prod.yml."
        },
        {
          "from": "cs",
          "to": "a",
          "label": "merged properties",
          "note": "The most specific file wins. The pod starts with a 2 second timeout.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Change at runtime",
      "steps": [
        {
          "at": "git",
          "label": "commit: payment_timeout=3s",
          "note": "The bank is slow during a festival sale, so ops raise the timeout.",
          "vars": {
            "payment_timeout": "3s in git"
          }
        },
        {
          "from": "a",
          "to": "cs",
          "label": "POST /actuator/busrefresh",
          "note": "One refresh call is made."
        },
        {
          "from": "cs",
          "to": "bus",
          "label": "refresh event",
          "note": "Spring Cloud Bus tells every instance."
        },
        {
          "from": "bus",
          "to": "b",
          "label": "refresh",
          "note": "Every order-service pod now uses 3 seconds, no restart.",
          "kind": "ok",
          "vars": {
            "payment_timeout": "3s live"
          }
        }
      ]
    }
  ]
};
