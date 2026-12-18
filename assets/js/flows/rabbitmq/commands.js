FLOWS["rabbitmq/commands"] = {
  "title": "rabbitmqctl, rabbitmqadmin and the HTTP API",
  "nodes": [
    {
      "id": "you",
      "label": "You",
      "sub": "terminal",
      "icon": "🧑‍💻",
      "x": 110,
      "y": 260,
      "w": 120
    },
    {
      "id": "ctl",
      "label": "rabbitmqctl",
      "sub": "node admin",
      "icon": "🛠️",
      "x": 380,
      "y": 120
    },
    {
      "id": "adm",
      "label": "rabbitmqadmin",
      "sub": "HTTP API",
      "icon": "🧰",
      "x": 380,
      "y": 400
    },
    {
      "id": "broker",
      "label": "RabbitMQ node",
      "sub": ":5672 / :15672",
      "icon": "🐇",
      "x": 700,
      "y": 260,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Daily checks",
      "steps": [
        {
          "from": "you",
          "to": "ctl",
          "label": "list_queues",
          "note": "See queue depth and consumers.",
          "code": "rabbitmqctl list_queues name messages messages_unacknowledged consumers"
        },
        {
          "from": "ctl",
          "to": "broker",
          "label": "status",
          "kind": "ok",
          "note": "Node health, memory and alarms."
        },
        {
          "from": "you",
          "to": "adm",
          "label": "declare queue",
          "note": "Create exchanges, queues and bindings through the management API.",
          "code": "rabbitmqadmin declare queue name=orders durable=true"
        },
        {
          "from": "adm",
          "to": "broker",
          "label": "publish test msg",
          "kind": "ok",
          "note": "Publish and fetch messages for debugging."
        }
      ]
    }
  ]
};
