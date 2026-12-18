FLOWS["kafka"] = {
  "title": "Kafka: producers, partitions, replication and consumer groups",
  "groups": [
    {
      "label": "Kafka cluster · topic 'orders' (3 partitions, RF=2)",
      "x": 250,
      "y": 30,
      "w": 460,
      "h": 470
    }
  ],
  "nodes": [
    {
      "id": "producer",
      "label": "Producer",
      "sub": "order-service",
      "icon": "📤",
      "x": 110,
      "y": 170
    },
    {
      "id": "producer2",
      "label": "Producer",
      "sub": "checkout-service",
      "icon": "📤",
      "x": 110,
      "y": 370
    },
    {
      "id": "p0",
      "label": "P0 leader",
      "sub": "broker 1 · offset 0..812",
      "icon": "📜",
      "w": 190,
      "x": 380,
      "y": 110
    },
    {
      "id": "p1",
      "label": "P1 leader",
      "sub": "broker 2 · offset 0..655",
      "icon": "📜",
      "w": 190,
      "x": 380,
      "y": 260
    },
    {
      "id": "p2",
      "label": "P2 leader",
      "sub": "broker 3 · offset 0..730",
      "icon": "📜",
      "w": 190,
      "x": 380,
      "y": 410
    },
    {
      "id": "f0",
      "label": "P0 follower",
      "sub": "broker 2 (ISR)",
      "icon": "🪞",
      "w": 140,
      "x": 610,
      "y": 110
    },
    {
      "id": "f1",
      "label": "P1 follower",
      "sub": "broker 3 (ISR)",
      "icon": "🪞",
      "w": 140,
      "x": 610,
      "y": 260
    },
    {
      "id": "c1",
      "label": "Consumer A1",
      "sub": "group: billing",
      "icon": "📥",
      "x": 880,
      "y": 110
    },
    {
      "id": "c2",
      "label": "Consumer A2",
      "sub": "group: billing",
      "icon": "📥",
      "x": 880,
      "y": 260
    },
    {
      "id": "c3",
      "label": "Consumer B1",
      "sub": "group: analytics",
      "icon": "📊",
      "x": 880,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Produce",
      "steps": [
        {
          "at": "producer",
          "label": "key = orderId 42",
          "note": "The partition is hash(key) % partitions, so all events for order 42 go to the same partition and stay in order."
        },
        {
          "from": "producer",
          "to": "p1",
          "label": "OrderPlaced(42)",
          "note": "Producers batch and compress records and send them straight to the partition's leader broker."
        },
        {
          "at": "p1",
          "label": "append offset 656",
          "note": "A partition is an append-only, immutable log on disk."
        },
        {
          "from": "p1",
          "to": "f1",
          "label": "replicate",
          "note": "Followers fetch from the leader."
        },
        {
          "from": "p1",
          "to": "producer",
          "label": "ack (acks=all)",
          "kind": "ok",
          "note": "With acks=all and min.insync.replicas=2 the write survives a broker crash."
        },
        {
          "from": "producer2",
          "to": "p0",
          "label": "PaymentDone(17)",
          "note": "Another key, another partition."
        },
        {
          "from": "p0",
          "to": "f0",
          "label": "replicate",
          "note": "Same replication for P0."
        }
      ]
    },
    {
      "name": "Consume",
      "steps": [
        {
          "at": "c1",
          "label": "join group 'billing'",
          "note": "Consumers in one group split the partitions: each partition is read by exactly one consumer in the group."
        },
        {
          "from": "p0",
          "to": "c1",
          "label": "poll() P0",
          "note": "Consumer A1 owns P0 and P1, A2 owns P2 (assigned by the group coordinator)."
        },
        {
          "from": "p1",
          "to": "c1",
          "label": "poll() P1",
          "note": "Consumers pull at their own pace."
        },
        {
          "from": "p2",
          "to": "c2",
          "label": "poll() P2",
          "note": "Work is parallel across partitions."
        },
        {
          "from": "c1",
          "to": "p1",
          "label": "commit offset 657",
          "note": "The consumer commits the offset after processing."
        },
        {
          "from": "p0",
          "to": "c3",
          "label": "same events",
          "note": "A different group (analytics) gets its own copy of every event with independent offsets."
        },
        {
          "at": "c2",
          "label": "crash",
          "kind": "err",
          "note": "A2 dies or stops heartbeating."
        },
        {
          "from": "p2",
          "to": "c1",
          "label": "rebalance → A1 takes P2",
          "kind": "warn",
          "note": "The group rebalances and A1 resumes P2 from the last committed offset."
        }
      ]
    }
  ]
};
