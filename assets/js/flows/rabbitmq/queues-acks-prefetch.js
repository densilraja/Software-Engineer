FLOWS["rabbitmq/queues-acks-prefetch"] = {
  "title": "Manual acks, prefetch and redelivery",
  "nodes": [
    {
      "id": "q",
      "label": "orders queue",
      "sub": "durable, quorum",
      "icon": "📬",
      "x": 150,
      "y": 260
    },
    {
      "id": "c1",
      "label": "Consumer A",
      "sub": "prefetch 10",
      "icon": "⚙️",
      "x": 480,
      "y": 120
    },
    {
      "id": "c2",
      "label": "Consumer B",
      "sub": "prefetch 10",
      "icon": "⚙️",
      "x": 480,
      "y": 400
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "orders",
      "icon": "🗄️",
      "x": 820,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Competing consumers",
      "steps": [
        {
          "from": "q",
          "to": "c1",
          "label": "10 unacked msgs",
          "note": "Each consumer gets at most prefetch unacknowledged messages, so work spreads evenly."
        },
        {
          "from": "q",
          "to": "c2",
          "label": "10 unacked msgs",
          "note": "Add consumers to the same queue to scale out processing."
        },
        {
          "from": "c1",
          "to": "db",
          "label": "save order",
          "note": "Do the work first."
        },
        {
          "from": "c1",
          "to": "q",
          "label": "basicAck",
          "kind": "ok",
          "note": "Ack only after the work is committed. The broker then deletes the message and sends the next one."
        }
      ]
    },
    {
      "name": "Consumer crashes",
      "steps": [
        {
          "at": "c2",
          "label": "crash mid-batch",
          "kind": "err",
          "note": "Consumer B dies with 10 unacked messages."
        },
        {
          "from": "q",
          "to": "c1",
          "label": "redelivered=true",
          "kind": "warn",
          "note": "The broker redelivers them to A. Processing must be idempotent because some may already be done."
        },
        {
          "from": "c1",
          "to": "q",
          "label": "ack",
          "kind": "ok",
          "note": "Nothing is lost, at the cost of possible duplicates: at-least-once delivery."
        }
      ]
    }
  ]
};
