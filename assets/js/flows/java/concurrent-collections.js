FLOWS["java/concurrent-collections"] = {
  "title": "Producer-consumer with a bounded BlockingQueue + ConcurrentHashMap counters",
  "nodes": [
    {
      "id": "p1",
      "label": "Producer 1",
      "sub": "HTTP thread",
      "icon": "📤",
      "x": 110,
      "y": 120
    },
    {
      "id": "p2",
      "label": "Producer 2",
      "sub": "HTTP thread",
      "icon": "📤",
      "x": 110,
      "y": 380
    },
    {
      "id": "q",
      "label": "ArrayBlockingQueue",
      "sub": "capacity 3",
      "icon": "📥",
      "w": 190,
      "x": 430,
      "y": 250
    },
    {
      "id": "c1",
      "label": "Consumer A",
      "sub": "take()",
      "icon": "👷",
      "x": 760,
      "y": 120
    },
    {
      "id": "c2",
      "label": "Consumer B",
      "sub": "take()",
      "icon": "👷",
      "x": 760,
      "y": 380
    },
    {
      "id": "map",
      "label": "ConcurrentHashMap",
      "sub": "merge(sku, 1, sum)",
      "icon": "🗺️",
      "w": 200,
      "x": 430,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Hand-off",
      "steps": [
        {
          "from": "p1",
          "to": "q",
          "label": "put(order1)",
          "note": "Producers add work without knowing who will process it."
        },
        {
          "from": "p2",
          "to": "q",
          "label": "put(order2)",
          "note": "The queue's internal lock makes concurrent puts safe."
        },
        {
          "from": "q",
          "to": "c1",
          "label": "take() → order1",
          "kind": "ok",
          "note": "Each item goes to exactly one consumer."
        },
        {
          "from": "q",
          "to": "c2",
          "label": "take() → order2",
          "kind": "ok",
          "note": "Take() → order2"
        },
        {
          "from": "c1",
          "to": "map",
          "label": "merge(\"sku-9\", 1, Integer::sum)",
          "note": "Shared counters use atomic per-key operations, not get-then-put.",
          "code": "counts.merge(sku, 1, Integer::sum);"
        },
        {
          "from": "c2",
          "to": "map",
          "label": "merge(\"sku-9\", 1, …)",
          "kind": "ok",
          "note": "Different bins update in parallel; the same bin is locked briefly."
        }
      ]
    },
    {
      "name": "Backpressure",
      "steps": [
        {
          "at": "q",
          "label": "queue full (3/3)",
          "kind": "warn",
          "note": "Consumers are slower than producers."
        },
        {
          "from": "p1",
          "to": "q",
          "label": "put() blocks",
          "kind": "warn",
          "note": "Bounded queue: producers wait instead of filling memory."
        },
        {
          "from": "q",
          "to": "c1",
          "label": "take() frees a slot",
          "kind": "ok",
          "note": "As soon as a consumer takes an item, a producer is unblocked."
        },
        {
          "from": "p2",
          "to": "q",
          "label": "offer(x, 100ms) → false",
          "kind": "err",
          "note": "With a timeout you can reject (e.g."
        }
      ]
    }
  ]
};
