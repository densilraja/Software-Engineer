FLOWS["os/synchronization"] = {
  "title": "Two checkouts update the Biryani sold counter",
  "nodes": [
    {
      "id": "t1",
      "label": "Thread 1",
      "sub": "counter++",
      "icon": "🧵",
      "x": 110,
      "y": 110
    },
    {
      "id": "t2",
      "label": "Thread 2",
      "sub": "counter++",
      "icon": "🧵",
      "x": 110,
      "y": 380
    },
    {
      "id": "mutex",
      "label": "Mutex",
      "sub": "owner: none",
      "icon": "🔒",
      "x": 400,
      "y": 245
    },
    {
      "id": "counter",
      "label": "counter",
      "sub": "shared memory",
      "icon": "🔢",
      "x": 680,
      "y": 245
    },
    {
      "id": "sem",
      "label": "Semaphore(2)",
      "sub": "DB connections",
      "icon": "🚦",
      "w": 160,
      "x": 880,
      "y": 90
    },
    {
      "id": "t3",
      "label": "Thread 3",
      "sub": "needs a connection",
      "icon": "🧵",
      "w": 170,
      "x": 880,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Race",
      "steps": [
        {
          "from": "t1",
          "to": "counter",
          "label": "load 5",
          "note": "Thread 1 reads the value into a register.",
          "vars": {
            "T1_read": "5"
          }
        },
        {
          "from": "t2",
          "to": "counter",
          "label": "load 5",
          "kind": "warn",
          "note": "Thread 2 is scheduled before Thread 1 stores.",
          "vars": {
            "T2_read": "5"
          }
        },
        {
          "from": "t1",
          "to": "counter",
          "label": "store 6",
          "note": "Thread 1 writes 5 + 1.",
          "vars": {
            "Sold": "6"
          }
        },
        {
          "from": "t2",
          "to": "counter",
          "label": "store 6",
          "kind": "err",
          "note": "Thread 2 also writes 6.",
          "vars": {
            "Sold": "6 (should be 7)"
          }
        }
      ]
    },
    {
      "name": "Mutex",
      "steps": [
        {
          "from": "t1",
          "to": "mutex",
          "label": "lock() → acquired",
          "kind": "ok",
          "note": "Thread 1 becomes the owner (an atomic CAS under the hood).",
          "vars": {
            "Owner": "T1"
          }
        },
        {
          "from": "t2",
          "to": "mutex",
          "label": "lock() → blocked",
          "kind": "warn",
          "note": "Thread 2 sleeps on the mutex's wait queue.",
          "vars": {
            "T2": "sleeping"
          }
        },
        {
          "from": "t1",
          "to": "counter",
          "label": "5 → 6",
          "note": "Critical section runs alone.",
          "vars": {
            "Sold": "6"
          }
        },
        {
          "from": "t1",
          "to": "mutex",
          "label": "unlock() → wake T2",
          "note": "Ownership passes on.",
          "vars": {
            "Owner": "T2"
          }
        },
        {
          "from": "t2",
          "to": "counter",
          "label": "6 → 7",
          "kind": "ok",
          "note": "Correct result.",
          "vars": {
            "Sold": "7 (correct)"
          }
        }
      ]
    },
    {
      "name": "Semaphore",
      "steps": [
        {
          "from": "t1",
          "to": "sem",
          "label": "acquire (2→1)",
          "kind": "ok",
          "note": "Up to two threads may use a DB connection.",
          "vars": {
            "Permits": "1"
          }
        },
        {
          "from": "t2",
          "to": "sem",
          "label": "acquire (1→0)",
          "kind": "ok",
          "note": "The second permit is taken.",
          "vars": {
            "Permits": "0"
          }
        },
        {
          "from": "t3",
          "to": "sem",
          "label": "acquire → waits",
          "kind": "warn",
          "note": "No permits left; Thread 3 blocks.",
          "vars": {
            "T3": "waiting"
          }
        },
        {
          "from": "t1",
          "to": "sem",
          "label": "release (0→1)",
          "note": "Thread 1 finishes.",
          "vars": {
            "Permits": "1"
          }
        },
        {
          "from": "sem",
          "to": "t3",
          "label": "permit granted",
          "kind": "ok",
          "note": "Thread 3 proceeds.",
          "vars": {
            "T3": "running"
          }
        }
      ]
    }
  ]
};
