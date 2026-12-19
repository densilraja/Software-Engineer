FLOWS["java/executors"] = {
  "title": "Order-service thread pool at 8 PM, then one parallel dashboard call",
  "nodes": [
    {
      "id": "client",
      "label": "submit(task)",
      "sub": "your code",
      "icon": "⌨️",
      "w": 150,
      "x": 110,
      "y": 180
    },
    {
      "id": "core1",
      "label": "core-1",
      "sub": "worker thread",
      "icon": "🧵",
      "w": 140,
      "x": 380,
      "y": 90
    },
    {
      "id": "core2",
      "label": "core-2",
      "sub": "worker thread",
      "icon": "🧵",
      "w": 140,
      "x": 380,
      "y": 270
    },
    {
      "id": "queue",
      "label": "Queue",
      "sub": "ArrayBlockingQueue(2)",
      "icon": "📥",
      "w": 190,
      "x": 620,
      "y": 180
    },
    {
      "id": "extra",
      "label": "extra-1",
      "sub": "up to maxPoolSize",
      "icon": "➕",
      "w": 150,
      "x": 870,
      "y": 90
    },
    {
      "id": "reject",
      "label": "Rejection policy",
      "sub": "CallerRuns / Abort",
      "icon": "⛔",
      "kind": "bad",
      "w": 180,
      "x": 870,
      "y": 270
    },
    {
      "id": "cf1",
      "label": "userClient.get()",
      "sub": "supplyAsync",
      "icon": "👤",
      "w": 170,
      "x": 140,
      "y": 440
    },
    {
      "id": "cf2",
      "label": "orderClient.list()",
      "sub": "supplyAsync",
      "icon": "🧾",
      "w": 180,
      "x": 420,
      "y": 440
    },
    {
      "id": "combine",
      "label": "thenCombine",
      "sub": "→ Dashboard",
      "icon": "🔗",
      "w": 160,
      "x": 700,
      "y": 440
    },
    {
      "id": "result",
      "label": "join()",
      "icon": "✅",
      "w": 110,
      "x": 910,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Task flow in a pool",
      "steps": [
        {
          "from": "client",
          "to": "core1",
          "label": "task 1",
          "note": "Fewer than corePoolSize threads are busy, so the task runs on a core thread.",
          "code": "new ThreadPoolExecutor(2, 3, 60, SECONDS,\n    new ArrayBlockingQueue<>(2),\n    new ThreadPoolExecutor.CallerRunsPolicy());",
          "vars": {
            "Core_busy": "1 of 2"
          }
        },
        {
          "from": "client",
          "to": "core2",
          "label": "task 2",
          "note": "Second core thread takes task 2.",
          "vars": {
            "Core_busy": "2 of 2"
          }
        },
        {
          "from": "client",
          "to": "queue",
          "label": "task 3, task 4",
          "kind": "warn",
          "note": "All core threads busy → new tasks wait in the queue.",
          "vars": {
            "Queue": "2 of 2"
          }
        },
        {
          "from": "client",
          "to": "extra",
          "label": "task 5",
          "kind": "warn",
          "note": "Queue full → the pool creates an extra thread, up to maximumPoolSize.",
          "vars": {
            "Threads": "3 (max)"
          }
        },
        {
          "from": "client",
          "to": "reject",
          "label": "task 6",
          "kind": "err",
          "note": "Max threads busy AND queue full → rejection.",
          "vars": {
            "Rejected": "task 6"
          }
        },
        {
          "from": "queue",
          "to": "core1",
          "label": "next task",
          "kind": "ok",
          "note": "When a worker finishes it pulls the next task from the queue."
        }
      ]
    },
    {
      "name": "CompletableFuture",
      "steps": [
        {
          "from": "client",
          "to": [
            "cf1",
            "cf2"
          ],
          "label": "supplyAsync(…, io)",
          "note": "Two independent remote calls start in parallel on an I/O executor.",
          "code": "var user   = supplyAsync(() -> userClient.get(id), io);\nvar orders = supplyAsync(() -> orderClient.list(id), io);\nvar dash   = user.thenCombine(orders, Dashboard::new)\n                 .orTimeout(2, SECONDS)\n                 .exceptionally(ex -> Dashboard.fallback(id));",
          "vars": {
            "Calls": "user + orders in parallel"
          }
        },
        {
          "from": "cf1",
          "to": "combine",
          "label": "User (120 ms)",
          "kind": "ok",
          "note": "The user call finishes first."
        },
        {
          "from": "cf2",
          "to": "combine",
          "label": "Orders (180 ms)",
          "kind": "ok",
          "note": "Total time ≈ the slower call (180 ms), not the sum (300 ms).",
          "vars": {
            "Took": "180 ms (not 300)"
          }
        },
        {
          "at": "combine",
          "label": "new Dashboard(user, orders)",
          "note": "ThenCombine runs once both are done."
        },
        {
          "from": "combine",
          "to": "result",
          "label": "Dashboard",
          "kind": "ok",
          "note": "If either call failed or exceeded 2 s, exceptionally would supply a fallback instead.",
          "vars": {
            "Result": "Ravi's dashboard"
          }
        }
      ]
    }
  ]
};
