FLOWS["kafka"] = {
  "title": "Food app order events flowing through Kafka on a Friday night",
  "nodes": [
    {
      "id": "producer",
      "label": "order-service",
      "sub": "producer",
      "icon": "📤",
      "x": 110,
      "y": 170
    },
    {
      "id": "producer2",
      "label": "payment-service",
      "sub": "producer",
      "icon": "📤",
      "x": 110,
      "y": 370
    },
    {
      "id": "p0",
      "label": "P0 leader",
      "sub": "broker 1",
      "icon": "📜",
      "w": 190,
      "x": 380,
      "y": 110
    },
    {
      "id": "p1",
      "label": "P1 leader",
      "sub": "broker 2",
      "icon": "📜",
      "w": 190,
      "x": 380,
      "y": 260
    },
    {
      "id": "p2",
      "label": "P2 leader",
      "sub": "broker 3",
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
      "label": "billing-1",
      "sub": "group billing",
      "icon": "📥",
      "x": 880,
      "y": 110
    },
    {
      "id": "c2",
      "label": "billing-2",
      "sub": "group billing",
      "icon": "📥",
      "x": 880,
      "y": 260
    },
    {
      "id": "c3",
      "label": "analytics-1",
      "sub": "group analytics",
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
          "label": "key = order #48213",
          "note": "Ravi places an order. order-service publishes OrderPlaced with the order id as the key. hash(key) % 3 picks partition 1, so every event for this order lands in the same place, in order.",
          "vars": {
            "Order": "#48213",
            "Partition": "P1",
            "Offset": "-"
          }
        },
        {
          "from": "producer",
          "to": "p1",
          "label": "OrderPlaced #48213",
          "note": "The event is batched with others from the same few milliseconds and sent straight to the leader of P1."
        },
        {
          "at": "p1",
          "label": "append at offset 656",
          "note": "The partition is an append only log. Ravi's event is record 656.",
          "vars": {
            "Offset": "656"
          }
        },
        {
          "from": "p1",
          "to": "f1",
          "label": "replicate",
          "note": "A follower on another broker copies it."
        },
        {
          "from": "p1",
          "to": "producer",
          "label": "ack (acks=all)",
          "note": "Only after 2 copies exist does order-service get the ack. A broker crash now cannot lose the order.",
          "kind": "ok"
        },
        {
          "from": "producer2",
          "to": "p0",
          "label": "PaymentDone #48177",
          "note": "Meanwhile payment-service publishes a payment for another order. Different key, different partition."
        },
        {
          "from": "p0",
          "to": "f0",
          "label": "replicate",
          "note": "Same safety for P0."
        }
      ]
    },
    {
      "name": "Consume",
      "steps": [
        {
          "at": "c1",
          "label": "join group billing",
          "note": "The billing team runs 2 consumers with the same group id. Kafka splits the 3 partitions between them.",
          "vars": {
            "Billing_lag": "0",
            "Consumers": "2"
          }
        },
        {
          "from": "p0",
          "to": "c1",
          "label": "poll P0",
          "note": "billing-1 reads P0 and P1, billing-2 reads P2."
        },
        {
          "from": "p1",
          "to": "c1",
          "label": "poll P1, gets #48213",
          "note": "billing-1 reads Ravi's OrderPlaced and creates his invoice."
        },
        {
          "from": "p2",
          "to": "c2",
          "label": "poll P2",
          "note": "Work runs in parallel across partitions."
        },
        {
          "from": "c1",
          "to": "p1",
          "label": "commit offset 657",
          "note": "After the invoice is saved, billing-1 records \"next read 657\".",
          "vars": {
            "Offset": "657 committed"
          }
        },
        {
          "from": "p0",
          "to": "c3",
          "label": "same events, own copy",
          "note": "The analytics team reads the same events in its own group for the \"orders per minute\" dashboard. Billing is not affected."
        },
        {
          "at": "c2",
          "label": "billing-2 crashes",
          "note": "billing-2 runs out of memory at 9:05 PM.",
          "kind": "err",
          "vars": {
            "Consumers": "1",
            "Billing_lag": "1,200"
          }
        },
        {
          "from": "p2",
          "to": "c1",
          "label": "rebalance: billing-1 takes P2",
          "note": "billing-1 picks up P2 from billing-2's last committed offset. No invoice is skipped.",
          "kind": "ok"
        }
      ]
    }
  ]
};
