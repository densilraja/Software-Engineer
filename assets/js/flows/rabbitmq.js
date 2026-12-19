FLOWS["rabbitmq"] = {
  "title": "After Ravi pays: emails and invoices through RabbitMQ",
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
      "label": "order-events exchange",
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
          "label": "order.paid #48213",
          "note": "Ravi's payment succeeds. order-service publishes one message to an exchange, never to a queue directly.",
          "vars": {
            "Order": "#48213",
            "email_queue": "0",
            "invoice_queue": "0"
          }
        },
        {
          "from": "ex",
          "to": "q1",
          "label": "matches order.*",
          "note": "The email queue is bound with order.*, so it gets a copy.",
          "vars": {
            "email_queue": "1"
          }
        },
        {
          "from": "ex",
          "to": "q2",
          "label": "matches order.paid",
          "note": "The invoice queue is bound with order.paid, so it gets its own copy.",
          "vars": {
            "invoice_queue": "1"
          }
        },
        {
          "from": "q1",
          "to": "c1",
          "label": "deliver",
          "note": "email-service receives it (up to its prefetch limit)."
        },
        {
          "from": "c1",
          "to": "q1",
          "label": "ack",
          "note": "\"Order confirmed\" email sent, so it acks and the broker deletes the message.",
          "kind": "ok",
          "vars": {
            "email_queue": "0"
          }
        },
        {
          "from": "q2",
          "to": "c2",
          "label": "deliver",
          "note": "invoice-service gets its copy at its own pace."
        },
        {
          "from": "c2",
          "to": "q2",
          "label": "nack: invoice DB down",
          "note": "The invoice DB is in maintenance, so it nacks. The message goes back to the queue to try again later. Ravi's email already went out.",
          "kind": "warn"
        }
      ]
    }
  ]
};
