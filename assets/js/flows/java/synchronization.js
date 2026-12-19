FLOWS["java/synchronization"] = {
  "title": "Two customers grab the last Biryanis: one lock, then a deadlock",
  "nodes": [
    {
      "id": "t1",
      "label": "Thread 1",
      "sub": "reserve(\"pen\", 2)",
      "icon": "🧵",
      "w": 170,
      "x": 110,
      "y": 110
    },
    {
      "id": "t2",
      "label": "Thread 2",
      "sub": "reserve(\"pen\", 3)",
      "icon": "🧵",
      "w": 170,
      "x": 110,
      "y": 410
    },
    {
      "id": "lock",
      "label": "Monitor lock",
      "sub": "synchronized (lock)",
      "icon": "🔐",
      "w": 190,
      "x": 420,
      "y": 260
    },
    {
      "id": "stock",
      "label": "stock[\"pen\"]",
      "sub": "shared: 4",
      "icon": "📦",
      "w": 160,
      "x": 720,
      "y": 260
    },
    {
      "id": "lockA",
      "label": "Lock A",
      "sub": "account #1",
      "icon": "🅰️",
      "w": 140,
      "x": 420,
      "y": 90
    },
    {
      "id": "lockB",
      "label": "Lock B",
      "sub": "account #2",
      "icon": "🅱️",
      "w": 140,
      "x": 420,
      "y": 430
    },
    {
      "id": "jstack",
      "label": "jstack",
      "sub": "deadlock detector",
      "icon": "🔎",
      "w": 150,
      "x": 860,
      "y": 90
    }
  ],
  "scenarios": [
    {
      "name": "Mutual exclusion",
      "steps": [
        {
          "from": "t1",
          "to": "lock",
          "label": "acquire",
          "kind": "ok",
          "note": "Thread 1 enters the synchronized block and owns the monitor.",
          "code": "synchronized (lock) {\n  int left = stock.get(sku);\n  if (left < qty) throw new IllegalStateException();\n  stock.put(sku, left - qty);\n}",
          "vars": {
            "Lock_owner": "Thread 1"
          }
        },
        {
          "from": "t2",
          "to": "lock",
          "label": "acquire",
          "kind": "warn",
          "note": "Thread 2 arrives at the same block…"
        },
        {
          "at": "t2",
          "label": "BLOCKED",
          "kind": "warn",
          "note": "…and must wait: only one thread may hold a monitor.",
          "vars": {
            "Thread_2": "BLOCKED"
          }
        },
        {
          "from": "lock",
          "to": "stock",
          "label": "T1: 4 - 2 = 2",
          "kind": "ok",
          "note": "Thread 1 checks and updates as one atomic unit.",
          "vars": {
            "Stock": "2"
          }
        },
        {
          "from": "lock",
          "to": "t1",
          "label": "release",
          "note": "Leaving the block releases the lock and publishes the write (visibility guarantee).",
          "vars": {
            "Lock_owner": "none"
          }
        },
        {
          "from": "t2",
          "to": "lock",
          "label": "acquire",
          "kind": "ok",
          "note": "Thread 2 now gets the lock…"
        },
        {
          "from": "lock",
          "to": "stock",
          "label": "T2: 2 < 3 → reject",
          "kind": "err",
          "note": "…and sees the UPDATED value 2, so it correctly refuses.",
          "vars": {
            "Thread_2": "rejected (wants 3)"
          }
        }
      ]
    },
    {
      "name": "Deadlock",
      "steps": [
        {
          "from": "t1",
          "to": "lockA",
          "label": "lock(A)",
          "kind": "ok",
          "note": "Thread 1 transfers #1 → #2: it locks A first…",
          "vars": {
            "T1_holds": "A"
          }
        },
        {
          "from": "t2",
          "to": "lockB",
          "label": "lock(B)",
          "kind": "ok",
          "note": "Thread 2 transfers #2 → #1: it locks B first.",
          "vars": {
            "T2_holds": "B"
          }
        },
        {
          "from": "t1",
          "to": "lockB",
          "label": "wait for B",
          "kind": "err",
          "note": "Thread 1 now needs B, which Thread 2 holds…"
        },
        {
          "from": "t2",
          "to": "lockA",
          "label": "wait for A",
          "kind": "err",
          "note": "…and Thread 2 needs A, which Thread 1 holds.",
          "vars": {
            "State": "deadlock"
          }
        },
        {
          "from": "jstack",
          "to": "lockA",
          "label": "Found one Java-level deadlock",
          "kind": "err",
          "note": "A thread dump shows the cycle."
        },
        {
          "at": "lockA",
          "label": "fix: always lock lower id first",
          "kind": "ok",
          "note": "If every thread locks accounts in the same order (by id), the cycle can't form.",
          "code": "Account first = a.id() < b.id() ? a : b;\nAccount second = first == a ? b : a;\nsynchronized (first) { synchronized (second) { … } }",
          "vars": {
            "Fix": "lock lower id first"
          }
        }
      ]
    }
  ]
};
