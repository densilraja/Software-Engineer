FLOWS["java/multithreading"] = {
  "title": "Thread life cycle: NEW → RUNNABLE → WAITING → TERMINATED",
  "nodes": [
    {
      "id": "new",
      "label": "NEW",
      "sub": "new Thread(task)",
      "icon": "🐣",
      "w": 160,
      "x": 110,
      "y": 90
    },
    {
      "id": "runnable",
      "label": "RUNNABLE",
      "sub": "ready / running",
      "icon": "🏃",
      "w": 160,
      "x": 420,
      "y": 90
    },
    {
      "id": "cpu",
      "label": "CPU core",
      "sub": "OS scheduler",
      "icon": "🧠",
      "w": 150,
      "x": 760,
      "y": 90
    },
    {
      "id": "blocked",
      "label": "BLOCKED",
      "sub": "waiting for a lock",
      "icon": "🚧",
      "w": 170,
      "x": 420,
      "y": 270
    },
    {
      "id": "waiting",
      "label": "WAITING",
      "sub": "join() / wait()",
      "icon": "⏸️",
      "w": 160,
      "x": 760,
      "y": 270
    },
    {
      "id": "timed",
      "label": "TIMED_WAITING",
      "sub": "sleep(500)",
      "icon": "⏱️",
      "w": 170,
      "x": 110,
      "y": 270
    },
    {
      "id": "term",
      "label": "TERMINATED",
      "sub": "run() finished",
      "icon": "🏁",
      "w": 170,
      "x": 420,
      "y": 440
    },
    {
      "id": "main",
      "label": "main thread",
      "sub": "t.join()",
      "icon": "🧵",
      "w": 160,
      "x": 760,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Life cycle",
      "steps": [
        {
          "at": "new",
          "label": "Thread t = new Thread(task)",
          "note": "The Thread object exists but no OS thread has been created yet.",
          "code": "Runnable task = () -> download(url);\nThread t = new Thread(task, \"worker-1\");",
          "vars": {
            "State": "NEW"
          }
        },
        {
          "from": "new",
          "to": "runnable",
          "label": "t.start()",
          "note": "Start() creates the real thread; it becomes RUNNABLE.",
          "vars": {
            "State": "RUNNABLE"
          }
        },
        {
          "from": "runnable",
          "to": "cpu",
          "label": "scheduled",
          "note": "The OS scheduler gives it a CPU core."
        },
        {
          "from": "cpu",
          "to": "timed",
          "label": "Thread.sleep(500)",
          "kind": "warn",
          "note": "Sleep pauses the thread for a time (it keeps any locks it holds).",
          "vars": {
            "State": "TIMED_WAITING"
          }
        },
        {
          "from": "timed",
          "to": "runnable",
          "label": "time elapsed",
          "note": "Back to RUNNABLE, waiting for a core again."
        },
        {
          "from": "runnable",
          "to": "blocked",
          "label": "synchronized (lock) busy",
          "kind": "warn",
          "note": "It tries to enter a synchronized block another thread owns → BLOCKED until the lock is free.",
          "vars": {
            "State": "BLOCKED"
          }
        },
        {
          "from": "blocked",
          "to": "runnable",
          "label": "lock acquired",
          "kind": "ok",
          "note": "The other thread exits the block; this one gets the lock.",
          "vars": {
            "State": "RUNNABLE"
          }
        },
        {
          "from": "main",
          "to": "waiting",
          "label": "main calls t.join()",
          "note": "Meanwhile the main thread waits for t to finish: main is WAITING.",
          "vars": {
            "Main": "WAITING"
          }
        },
        {
          "from": "runnable",
          "to": "term",
          "label": "run() returns",
          "kind": "ok",
          "note": "The task completes; t is TERMINATED and can't be restarted.",
          "vars": {
            "State": "TERMINATED"
          }
        },
        {
          "from": "term",
          "to": "main",
          "label": "join() returns",
          "kind": "ok",
          "note": "The waiting main thread wakes up and continues."
        }
      ]
    },
    {
      "name": "Race condition",
      "steps": [
        {
          "from": "runnable",
          "to": "cpu",
          "label": "T1: read count = 5",
          "note": "Two threads run count++ on a shared field.",
          "code": "count++;  // read, add 1, write: NOT atomic",
          "vars": {
            "T1_read": "5"
          }
        },
        {
          "from": "blocked",
          "to": "cpu",
          "label": "T2: read count = 5",
          "kind": "warn",
          "note": "Before T1 writes, T2 reads the same old value.",
          "vars": {
            "T2_read": "5"
          }
        },
        {
          "at": "cpu",
          "label": "T1 writes 6, T2 writes 6",
          "kind": "err",
          "note": "Both write 6.",
          "vars": {
            "count": "6 (should be 7)"
          }
        }
      ]
    }
  ]
};
