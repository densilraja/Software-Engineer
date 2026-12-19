FLOWS["redis/distributed-locks"] = {
  "title": "Two pods try to assign the same rider",
  "nodes": [
    {
      "id": "a",
      "label": "dispatch pod A",
      "sub": "token t-A",
      "icon": "🅰️",
      "x": 110,
      "y": 120
    },
    {
      "id": "b",
      "label": "dispatch pod B",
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
      "label": "Assignments DB",
      "sub": "riders",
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
          "label": "SET lock:rider:77 t-A NX PX 30000",
          "note": "Pod A wants to assign rider Arjun to Ravi's order. It gets the lock.",
          "vars": {
            "Lock_owner": "A",
            "Rider77": "free"
          }
        },
        {
          "from": "b",
          "to": "redis",
          "label": "SET lock:rider:77 t-B NX",
          "note": "Pod B wants Arjun for another order. Lock taken, so it picks another rider."
        },
        {
          "from": "a",
          "to": "db",
          "label": "assign rider 77 to #48213",
          "note": "Only A changes Arjun's assignment.",
          "vars": {
            "Rider77": "on #48213"
          }
        },
        {
          "from": "a",
          "to": "redis",
          "label": "Lua: delete only if value is t-A",
          "note": "A releases only its own lock, never someone else's.",
          "kind": "ok",
          "vars": {
            "Lock_owner": "none"
          }
        }
      ]
    },
    {
      "name": "Long GC pause",
      "steps": [
        {
          "from": "a",
          "to": "redis",
          "label": "lock, fencing token 41",
          "note": "A gets the lock with token 41.",
          "vars": {
            "Lock_owner": "A (41)"
          }
        },
        {
          "at": "a",
          "label": "40 s GC pause",
          "note": "A freezes. The 30 s lock expires while it sleeps.",
          "kind": "warn",
          "vars": {
            "Lock_owner": "expired"
          }
        },
        {
          "from": "b",
          "to": "redis",
          "label": "lock, token 42",
          "note": "B correctly takes the free lock.",
          "vars": {
            "Lock_owner": "B (42)"
          }
        },
        {
          "from": "b",
          "to": "db",
          "label": "assign with token 42",
          "note": "B assigns Arjun to order #48290."
        },
        {
          "from": "a",
          "to": "db",
          "label": "late write with token 41",
          "note": "A wakes up and tries to write. The DB rejects it because 41 is older than 42. Arjun is not double booked.",
          "kind": "ok"
        }
      ]
    }
  ]
};
