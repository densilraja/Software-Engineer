FLOWS["kafka/topics-partitions"] = {
  "title": "Same key → same partition → ordered events",
  "nodes": [
    {
      "id": "prod",
      "label": "Producer",
      "sub": "murmur2(key) % 3",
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
      "label": "consumer B",
      "icon": "📥",
      "x": 840,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Keyed",
      "steps": [
        {
          "from": "prod",
          "to": "p2",
          "label": "key order-1001: CREATED",
          "note": "Hash(order-1001) % 3 = 2."
        },
        {
          "from": "prod",
          "to": "p0",
          "label": "key order-2002: CREATED",
          "note": "Another order lands elsewhere."
        },
        {
          "from": "prod",
          "to": "p2",
          "label": "key order-1001: PAID",
          "note": "Same key → same partition, appended after CREATED."
        },
        {
          "from": "prod",
          "to": "p2",
          "label": "key order-1001: SHIPPED",
          "kind": "ok",
          "note": "Events for one order stay in order."
        },
        {
          "from": "p2",
          "to": "c2",
          "label": "read in offset order",
          "kind": "ok",
          "note": "The consumer sees CREATED → PAID → SHIPPED."
        }
      ]
    },
    {
      "name": "Add a partition",
      "steps": [
        {
          "at": "prod",
          "label": "partitions 3 → 4",
          "kind": "warn",
          "note": "Hash % 4 differs from hash % 3."
        },
        {
          "from": "prod",
          "to": "p1",
          "label": "order-1001: DELIVERED → new partition",
          "kind": "err",
          "note": "New events for the same key may land elsewhere — per-key ordering breaks across the change."
        }
      ]
    }
  ]
};
