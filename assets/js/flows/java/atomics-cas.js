FLOWS["java/atomics-cas"] = {
  "title": "Two threads count Biryani orders",
  "nodes": [
    {
      "id": "t1",
      "label": "Thread 1",
      "sub": "order 48213",
      "icon": "🧵",
      "x": 120,
      "y": 140
    },
    {
      "id": "t2",
      "label": "Thread 2",
      "sub": "order 48214",
      "icon": "🧵",
      "x": 120,
      "y": 400
    },
    {
      "id": "cell",
      "label": "AtomicInteger",
      "sub": "sold",
      "icon": "🔢",
      "x": 480,
      "y": 260
    },
    {
      "id": "cpu",
      "label": "CPU CAS",
      "sub": "compare and swap",
      "icon": "⚙️",
      "x": 820,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "CAS race",
      "steps": [
        {
          "from": "t1",
          "to": "cell",
          "label": "read 41",
          "note": "Both threads read the same value.",
          "vars": {
            "Sold": "41"
          }
        },
        {
          "from": "t2",
          "to": "cell",
          "label": "read 41",
          "note": "Thread 2 also sees 41."
        },
        {
          "from": "t1",
          "to": "cpu",
          "label": "CAS(41, 42)",
          "note": "Value still 41, so it succeeds.",
          "kind": "ok",
          "vars": {
            "Sold": "42"
          }
        },
        {
          "from": "t2",
          "to": "cpu",
          "label": "CAS(41, 42)",
          "note": "Value is 42 now, so it fails.",
          "kind": "warn",
          "vars": {
            "Retries": "1"
          }
        },
        {
          "from": "t2",
          "to": "cell",
          "label": "reread 42",
          "note": "Retry the loop with the fresh value."
        },
        {
          "from": "t2",
          "to": "cpu",
          "label": "CAS(42, 43)",
          "note": "Succeeds: no update was lost.",
          "kind": "ok",
          "vars": {
            "Sold": "43"
          },
          "code": "int cur;\ndo {\n    cur = sold.get();\n} while (!sold.compareAndSet(cur, cur + 1));",
          "lang": "java"
        }
      ]
    }
  ]
};
