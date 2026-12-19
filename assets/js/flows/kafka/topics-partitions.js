FLOWS["kafka/topics-partitions"] = {
  "title": "Why Ravi's order events always arrive in the right order",
  "nodes": [
    {
      "id": "prod",
      "label": "order-service",
      "sub": "producer",
      "icon": "📤",
      "w": 170,
      "x": 120,
      "y": 250
    },
    {
      "id": "p0",
      "label": "orders-0",
      "sub": "0 1 2 3 …",
      "icon": "📜",
      "x": 480,
      "y": 90
    },
    {
      "id": "p1",
      "label": "orders-1",
      "sub": "0 1 2 …",
      "icon": "📜",
      "x": 480,
      "y": 250
    },
    {
      "id": "p2",
      "label": "orders-2",
      "sub": "0 1 2 3 4 …",
      "icon": "📜",
      "x": 480,
      "y": 410
    },
    {
      "id": "c1",
      "label": "consumer A",
      "icon": "📥",
      "x": 840,
      "y": 160
    },
    {
      "id": "c2",
      "label": "tracking-service",
      "icon": "📥",
      "x": 840,
      "y": 360,
      "sub": "consumer"
    }
  ],
  "scenarios": [
    {
      "name": "Keyed by order id",
      "steps": [
        {
          "from": "prod",
          "to": "p2",
          "label": "#48213: PLACED",
          "note": "hash(48213) % 3 = 2, so partition 2.",
          "vars": {
            "Order": "#48213",
            "Seen_by_tracking": "-"
          }
        },
        {
          "from": "prod",
          "to": "p0",
          "label": "#48214: PLACED",
          "note": "Priya's order hashes to partition 0."
        },
        {
          "from": "prod",
          "to": "p2",
          "label": "#48213: PAID",
          "note": "Same key, same partition, appended after PLACED."
        },
        {
          "from": "prod",
          "to": "p2",
          "label": "#48213: OUT_FOR_DELIVERY",
          "note": "Still partition 2."
        },
        {
          "from": "p2",
          "to": "c2",
          "label": "read in offset order",
          "note": "The tracking screen moves PLACED, PAID, OUT_FOR_DELIVERY, never backwards.",
          "kind": "ok",
          "vars": {
            "Seen_by_tracking": "PLACED, PAID, OUT"
          }
        }
      ]
    },
    {
      "name": "Adding a partition later",
      "steps": [
        {
          "at": "prod",
          "label": "partitions 3 to 4",
          "note": "The team adds a partition for more throughput. hash % 4 is different from hash % 3.",
          "kind": "warn"
        },
        {
          "from": "prod",
          "to": "p1",
          "label": "#48213: DELIVERED to a new partition",
          "note": "The DELIVERED event may now land in another partition and be read before OUT_FOR_DELIVERY.",
          "kind": "err",
          "vars": {
            "Seen_by_tracking": "DELIVERED before OUT?"
          }
        }
      ]
    }
  ]
};
