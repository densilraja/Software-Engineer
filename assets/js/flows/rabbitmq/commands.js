FLOWS["rabbitmq/commands"] = {
  "title": "Checking the food app's queues on a busy night",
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
      "sub": "rabbit@mq1",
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
          "note": "The sms queue has 12,400 messages waiting. Something is slow.",
          "vars": {
            "sms_queue": "12,400",
            "consumers": "1"
          },
          "code": "rabbitmqctl list_queues name messages messages_unacknowledged consumers"
        },
        {
          "from": "ctl",
          "to": "broker",
          "label": "status",
          "note": "Memory and disk are fine, no alarms. So the consumers are the problem."
        },
        {
          "from": "you",
          "to": "adm",
          "label": "declare queue",
          "note": "Create a test queue for debugging.",
          "code": "rabbitmqadmin declare queue name=orders durable=true"
        },
        {
          "from": "adm",
          "to": "broker",
          "label": "publish test message",
          "note": "Publish a fake order and fetch it to check routing end to end. Scaling sms-service to 4 consumers drains the queue.",
          "kind": "ok",
          "vars": {
            "consumers": "4"
          }
        }
      ]
    }
  ]
};
