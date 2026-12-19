FLOWS["rabbitmq/queues-acks-prefetch"] = {
  "title": "Two invoice workers share the queue, one crashes",
  "nodes": [
    {
      "id": "q",
      "label": "invoices queue",
      "sub": "durable, quorum",
      "icon": "📬",
      "x": 150,
      "y": 260
    },
    {
      "id": "c1",
      "label": "invoice worker A",
      "sub": "prefetch 10",
      "icon": "⚙️",
      "x": 480,
      "y": 120
    },
    {
      "id": "c2",
      "label": "invoice worker B",
      "sub": "prefetch 10",
      "icon": "⚙️",
      "x": 480,
      "y": 400
    },
    {
      "id": "db",
      "label": "Invoices DB",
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
          "label": "10 unacked messages",
          "note": "Prefetch 10: each worker holds at most 10 unfinished invoices.",
          "vars": {
            "A_unacked": "10",
            "B_unacked": "0"
          }
        },
        {
          "from": "q",
          "to": "c2",
          "label": "10 unacked messages",
          "note": "Adding a second worker doubles throughput.",
          "vars": {
            "B_unacked": "10"
          }
        },
        {
          "from": "c1",
          "to": "db",
          "label": "save invoice #48213",
          "note": "Do the work first."
        },
        {
          "from": "c1",
          "to": "q",
          "label": "basicAck",
          "note": "Ack only after the invoice is committed.",
          "kind": "ok",
          "vars": {
            "A_unacked": "9"
          }
        }
      ]
    },
    {
      "name": "Worker crashes",
      "steps": [
        {
          "at": "c2",
          "label": "crash with 10 unacked",
          "note": "Worker B is killed during a deploy.",
          "kind": "err"
        },
        {
          "from": "q",
          "to": "c1",
          "label": "redelivered=true",
          "note": "The broker gives those 10 invoices to A. Some may already be saved, so saving must be idempotent.",
          "vars": {
            "A_unacked": "19",
            "B_unacked": "0"
          }
        },
        {
          "from": "c1",
          "to": "q",
          "label": "ack",
          "note": "No invoice is lost. Duplicates are possible, so check the order id before inserting.",
          "kind": "ok"
        }
      ]
    }
  ]
};
