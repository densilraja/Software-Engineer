FLOWS["java/coordination-utilities"] = {
  "title": "CountDownLatch waits for warm-up; Semaphore caps concurrent calls",
  "nodes": [
    {
      "id": "main",
      "label": "main thread",
      "sub": "latch.await()",
      "icon": "🧵",
      "x": 110,
      "y": 120
    },
    {
      "id": "latch",
      "label": "CountDownLatch",
      "sub": "count 3 → 0",
      "icon": "⏱️",
      "w": 170,
      "x": 400,
      "y": 120
    },
    {
      "id": "w1",
      "label": "db warm-up",
      "icon": "🗄️",
      "x": 720,
      "y": 60,
      "w": 140
    },
    {
      "id": "w2",
      "label": "cache warm-up",
      "icon": "⚡",
      "x": 720,
      "y": 160,
      "w": 150
    },
    {
      "id": "w3",
      "label": "kafka warm-up",
      "icon": "📨",
      "x": 900,
      "y": 110,
      "w": 150
    },
    {
      "id": "callers",
      "label": "8 request threads",
      "icon": "👥",
      "w": 170,
      "x": 110,
      "y": 400
    },
    {
      "id": "sem",
      "label": "Semaphore(5)",
      "sub": "permits",
      "icon": "🎟️",
      "x": 400,
      "y": 400
    },
    {
      "id": "api",
      "label": "Partner API",
      "sub": "max 5 parallel",
      "icon": "🌐",
      "w": 160,
      "x": 760,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "CountDownLatch",
      "steps": [
        {
          "from": "main",
          "to": "latch",
          "label": "await()",
          "kind": "warn",
          "note": "Main blocks until the count reaches zero."
        },
        {
          "from": "w1",
          "to": "latch",
          "label": "countDown() → 2",
          "note": "Each worker counts down when done."
        },
        {
          "from": "w2",
          "to": "latch",
          "label": "countDown() → 1",
          "note": "CountDown() → 1"
        },
        {
          "from": "w3",
          "to": "latch",
          "label": "countDown() → 0",
          "note": "CountDown() → 0"
        },
        {
          "from": "latch",
          "to": "main",
          "label": "released → start server",
          "kind": "ok",
          "note": "One-shot: the latch can't be reset."
        }
      ]
    },
    {
      "name": "Semaphore",
      "steps": [
        {
          "from": "callers",
          "to": "sem",
          "label": "tryAcquire() × 8",
          "note": "Eight threads want to call the partner."
        },
        {
          "from": "sem",
          "to": "api",
          "label": "5 permits granted",
          "kind": "ok",
          "note": "Only five calls run at once (bulkhead)."
        },
        {
          "at": "sem",
          "label": "3 wait (or time out → 429)",
          "kind": "warn",
          "note": "Others wait for a permit or give up after a timeout."
        },
        {
          "from": "api",
          "to": "sem",
          "label": "release() in finally",
          "kind": "ok",
          "note": "Each finished call returns its permit, admitting the next waiter."
        }
      ]
    }
  ]
};
