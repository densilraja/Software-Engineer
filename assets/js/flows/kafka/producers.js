FLOWS["kafka/producers"] = {
  "title": "Batching, acks=all and idempotent retries",
  "nodes": [
    {
      "id": "app",
      "label": "send()",
      "sub": "KafkaTemplate",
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
          "label": "record (key, value)",
          "note": "Serialized and assigned to a partition."
        },
        {
          "at": "acc",
          "label": "linger 10 ms, fill batch",
          "note": "Batching = fewer, bigger requests."
        },
        {
          "from": "acc",
          "to": "sender",
          "label": "ready batch",
          "note": "Ready batch"
        },
        {
          "from": "sender",
          "to": "leader",
          "label": "ProduceRequest (pid 7, seq 41)",
          "note": "Idempotent producer tags batches with id + sequence."
        },
        {
          "from": "leader",
          "to": "f1",
          "label": "replicate",
          "note": "Acks=all waits for all in-sync replicas."
        },
        {
          "from": "leader",
          "to": "f2",
          "label": "replicate",
          "note": "Replicate"
        },
        {
          "from": "leader",
          "to": "sender",
          "label": "ack offset 9001",
          "kind": "ok",
          "note": "Callback fires with partition and offset."
        }
      ]
    },
    {
      "name": "Lost ack retry",
      "steps": [
        {
          "from": "sender",
          "to": "leader",
          "label": "seq 42",
          "note": "Batch written…"
        },
        {
          "at": "sender",
          "label": "ack lost (timeout)",
          "kind": "err",
          "note": "…but the ack never arrives."
        },
        {
          "from": "sender",
          "to": "leader",
          "label": "retry seq 42",
          "kind": "warn",
          "note": "The producer retries the same batch."
        },
        {
          "from": "leader",
          "to": "sender",
          "label": "duplicate seq → ignored, ack",
          "kind": "ok",
          "note": "Idempotence: the broker detects the repeat."
        }
      ]
    }
  ]
};
