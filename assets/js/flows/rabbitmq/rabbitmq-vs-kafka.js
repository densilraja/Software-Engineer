FLOWS["rabbitmq/rabbitmq-vs-kafka"] = {
  "title": "Same order event: a job queue vs a replayable log",
  "nodes": [
    {
      "id": "p",
      "label": "order-service",
      "sub": "same event",
      "icon": "📤",
      "x": 100,
      "y": 260,
      "w": 120
    },
    {
      "id": "rmq",
      "label": "RabbitMQ queue",
      "sub": "delete on ack",
      "icon": "🐇",
      "x": 380,
      "y": 120,
      "w": 160
    },
    {
      "id": "kafka",
      "label": "Kafka partition",
      "sub": "append-only log",
      "icon": "📜",
      "x": 380,
      "y": 400,
      "w": 160
    },
    {
      "id": "w1",
      "label": "SMS worker",
      "sub": "task consumer",
      "icon": "⚙️",
      "x": 700,
      "y": 120
    },
    {
      "id": "g1",
      "label": "analytics",
      "sub": "offset 1200",
      "icon": "📊",
      "x": 700,
      "y": 330
    },
    {
      "id": "g2",
      "label": "new fraud service",
      "sub": "replay from 0",
      "icon": "🆕",
      "x": 700,
      "y": 470
    }
  ],
  "scenarios": [
    {
      "name": "Same event, two brokers",
      "steps": [
        {
          "from": "p",
          "to": "rmq",
          "label": "send \"SMS for #48213\"",
          "note": "A task: send one SMS. RabbitMQ is great for this.",
          "vars": {
            "In_RabbitMQ": "1",
            "In_Kafka": "0"
          }
        },
        {
          "from": "rmq",
          "to": "w1",
          "label": "push + ack",
          "note": "Once acked, the message is gone. Job done.",
          "vars": {
            "In_RabbitMQ": "0"
          }
        },
        {
          "from": "p",
          "to": "kafka",
          "label": "append OrderPlaced",
          "note": "The same fact goes to Kafka, which keeps it for 7 days.",
          "vars": {
            "In_Kafka": "kept 7 days"
          }
        },
        {
          "from": "kafka",
          "to": "g1",
          "label": "read from offset",
          "note": "Analytics reads it at its own pace."
        },
        {
          "from": "kafka",
          "to": "g2",
          "label": "replay last week",
          "note": "A fraud service launched today reads last week's orders too. RabbitMQ could not do this.",
          "kind": "ok"
        }
      ]
    }
  ]
};
