FLOWS["rabbitmq"] = {
  "title": "Producer → exchange → queue → consumer, with acks",
  "nodes": [
    {
      "id": "prod",
      "label": "order-service",
      "sub": "producer",
      "icon": "🧾",
      "x": 110,
      "y": 260,
      "w": 150
    },
    {
      "id": "ex",
      "label": "orders exchange",
      "sub": "topic",
      "icon": "🔀",
      "x": 350,
      "y": 260,
      "w": 160
    },
    {
      "id": "q1",
      "label": "email queue",
      "sub": "order.*",
      "icon": "📬",
      "x": 600,
      "y": 120
    },
    {
      "id": "q2",
      "label": "invoice queue",
      "sub": "order.paid",
      "icon": "📬",
      "x": 600,
      "y": 400
    },
    {
      "id": "c1",
      "label": "email-service",
      "sub": "consumer",
      "icon": "📧",
      "x": 870,
      "y": 120,
      "w": 150
    },
    {
      "id": "c2",
      "label": "invoice-service",
      "sub": "consumer",
      "icon": "🧮",
      "x": 870,
      "y": 400,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Publish and route",
      "steps": [
        {
          "from": "prod",
          "to": "ex",
          "label": "order.paid",
          "note": "Producers never write to a queue directly. They publish to an exchange with a routing key."
        },
        {
          "from": "ex",
          "to": "q1",
          "label": "matches order.*",
          "note": "Bindings decide which queues get a copy. Both queues match this key."
        },
        {
          "from": "ex",
          "to": "q2",
          "label": "matches order.paid",
          "note": "Each matching queue gets its own copy of the message."
        },
        {
          "from": "q1",
          "to": "c1",
          "label": "deliver",
          "note": "The broker pushes messages to consumers, up to the prefetch limit."
        },
        {
          "from": "c1",
          "to": "q1",
          "label": "ack",
          "kind": "ok",
          "note": "After the email is sent, the consumer acks and the broker deletes the message."
        },
        {
          "from": "q2",
          "to": "c2",
          "label": "deliver",
          "note": "The invoice service gets its own copy at its own pace."
        },
        {
          "from": "c2",
          "to": "q2",
          "label": "nack: DB down",
          "kind": "err",
          "note": "If processing fails, a nack (or a crash before ack) sends it back or to a dead-letter queue."
        }
      ]
    }
  ]
};
