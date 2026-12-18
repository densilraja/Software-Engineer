FLOWS["rabbitmq/rabbitmq-vs-kafka"] = {
  "title": "Smart broker queues vs a replayable log",
  "nodes": [
    {
      "id": "p",
      "label": "Producer",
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
      "label": "Worker",
      "sub": "task consumer",
      "icon": "⚙️",
      "x": 700,
      "y": 120
    },
    {
      "id": "g1",
      "label": "Analytics group",
      "sub": "offset 1200",
      "icon": "📊",
      "x": 700,
      "y": 330
    },
    {
      "id": "g2",
      "label": "New service",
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
          "label": "send task",
          "note": "RabbitMQ routes messages through exchanges to queues."
        },
        {
          "from": "rmq",
          "to": "w1",
          "label": "push + ack",
          "kind": "ok",
          "note": "Once acked, the message is gone. Great for job queues, RPC and complex routing."
        },
        {
          "from": "p",
          "to": "kafka",
          "label": "append event",
          "note": "Kafka appends the event to a partition log and keeps it for the retention period."
        },
        {
          "from": "kafka",
          "to": "g1",
          "label": "poll from offset",
          "kind": "ok",
          "note": "Consumers pull and track their own offset. Many groups read the same data independently."
        },
        {
          "from": "kafka",
          "to": "g2",
          "label": "replay history",
          "kind": "ok",
          "note": "A new service can read last week's events. RabbitMQ can't do that because acked messages are deleted."
        }
      ]
    }
  ]
};
