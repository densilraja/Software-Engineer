FLOWS["kafka/producers"] = {
  "title": "order-service sending OrderPlaced safely",
  "nodes": [
    {
      "id": "app",
      "label": "order-service",
      "sub": "send()",
      "icon": "☕",
      "x": 100,
      "y": 250
    },
    {
      "id": "acc",
      "label": "Accumulator",
      "sub": "batch per partition",
      "icon": "🧺",
      "w": 170,
      "x": 330,
      "y": 250
    },
    {
      "id": "sender",
      "label": "Sender thread",
      "sub": "lz4 compressed",
      "icon": "🚚",
      "w": 160,
      "x": 560,
      "y": 250
    },
    {
      "id": "leader",
      "label": "Leader",
      "sub": "orders-2",
      "icon": "👑",
      "x": 820,
      "y": 130
    },
    {
      "id": "f1",
      "label": "Follower",
      "sub": "ISR",
      "icon": "📋",
      "x": 820,
      "y": 300,
      "w": 130
    },
    {
      "id": "f2",
      "label": "Follower",
      "sub": "ISR",
      "icon": "📋",
      "x": 820,
      "y": 440,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "acks=all",
      "steps": [
        {
          "from": "app",
          "to": "acc",
          "label": "OrderPlaced #48213",
          "note": "The event is serialized and assigned to a partition by its key.",
          "vars": {
            "Batch_size": "1",
            "Acked": "no"
          }
        },
        {
          "at": "acc",
          "label": "wait 10 ms, fill batch",
          "note": "At dinner rush 60 orders arrive in those 10 ms, so they go in one request instead of 60.",
          "vars": {
            "Batch_size": "60"
          }
        },
        {
          "from": "acc",
          "to": "sender",
          "label": "batch ready",
          "note": "The background sender thread picks it up."
        },
        {
          "from": "sender",
          "to": "leader",
          "label": "ProduceRequest (pid 7, seq 41)",
          "note": "The idempotent producer tags the batch with its id and a sequence number."
        },
        {
          "from": "leader",
          "to": "f1",
          "label": "replicate",
          "note": "acks=all waits for in-sync followers."
        },
        {
          "from": "leader",
          "to": "f2",
          "label": "replicate",
          "note": "Both followers copy it."
        },
        {
          "from": "leader",
          "to": "sender",
          "label": "ack, offset 9001",
          "note": "The send() callback fires. Ravi's order is safely stored.",
          "kind": "ok",
          "vars": {
            "Acked": "yes"
          }
        }
      ]
    },
    {
      "name": "Lost ack, retry",
      "steps": [
        {
          "from": "sender",
          "to": "leader",
          "label": "seq 42",
          "note": "The next batch is written...",
          "vars": {
            "Acked": "no"
          }
        },
        {
          "at": "sender",
          "label": "ack lost (timeout)",
          "note": "...but a network blip drops the reply.",
          "kind": "warn"
        },
        {
          "from": "sender",
          "to": "leader",
          "label": "retry seq 42",
          "note": "The producer sends the same batch again."
        },
        {
          "from": "leader",
          "to": "sender",
          "label": "seq 42 already stored, ignored",
          "note": "The broker sees a repeat sequence number and does not write it twice. No duplicate orders.",
          "kind": "ok",
          "vars": {
            "Acked": "yes (once)"
          }
        }
      ]
    }
  ]
};
