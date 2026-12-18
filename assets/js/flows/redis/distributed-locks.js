FLOWS["redis/distributed-locks"] = {
  "title": "SET NX PX lock, safe release, and why fencing tokens matter",
  "nodes": [
    {
      "id": "a",
      "label": "Instance A",
      "sub": "token t-A",
      "icon": "🅰️",
      "x": 110,
      "y": 120
    },
    {
      "id": "b",
      "label": "Instance B",
      "sub": "token t-B",
      "icon": "🅱️",
      "x": 110,
      "y": 380
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "lock:order:1001",
      "icon": "🟥",
      "w": 160,
      "x": 450,
      "y": 250
    },
    {
      "id": "db",
      "label": "Payments DB",
      "sub": "checks fence",
      "icon": "🗄️",
      "x": 820,
      "y": 250,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Normal",
      "steps": [
        {
          "from": "a",
          "to": "redis",
          "label": "SET lock t-A NX PX 30000 → OK",
          "kind": "ok",
          "note": "A wins the lock."
        },
        {
          "from": "b",
          "to": "redis",
          "label": "SET lock t-B NX → nil",
          "kind": "warn",
          "note": "B fails and retries later."
        },
        {
          "from": "a",
          "to": "db",
          "label": "charge order 1001",
          "note": "Critical section."
        },
        {
          "from": "a",
          "to": "redis",
          "label": "Lua: if GET==t-A then DEL",
          "kind": "ok",
          "note": "Atomic compare-and-delete releases only A's own lock."
        }
      ]
    },
    {
      "name": "GC pause",
      "steps": [
        {
          "from": "a",
          "to": "redis",
          "label": "lock (fence 41)",
          "note": "A acquires with fencing token 41."
        },
        {
          "at": "a",
          "label": "40s GC pause",
          "kind": "err",
          "note": "The lock's 30s TTL runs out while A is frozen."
        },
        {
          "from": "b",
          "to": "redis",
          "label": "lock (fence 42)",
          "note": "B legitimately acquires the expired lock."
        },
        {
          "from": "b",
          "to": "db",
          "label": "write with fence 42",
          "kind": "ok",
          "note": "Write with fence 42"
        },
        {
          "from": "a",
          "to": "db",
          "label": "late write with fence 41",
          "kind": "err",
          "note": "DB rejects it: 41 < 42."
        }
      ]
    }
  ]
};
