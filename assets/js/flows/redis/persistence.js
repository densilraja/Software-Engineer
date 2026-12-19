FLOWS["redis/persistence"] = {
  "title": "Restarting Redis without losing today's cart data",
  "nodes": [
    {
      "id": "client",
      "label": "food app",
      "sub": "writes",
      "icon": "📱",
      "x": 100,
      "y": 250
    },
    {
      "id": "redis",
      "label": "Redis (parent)",
      "sub": "keeps serving",
      "icon": "🟥",
      "w": 170,
      "x": 360,
      "y": 250
    },
    {
      "id": "child",
      "label": "Forked child",
      "sub": "copy-on-write",
      "icon": "👶",
      "w": 170,
      "x": 640,
      "y": 100
    },
    {
      "id": "rdb",
      "label": "dump.rdb",
      "sub": "snapshot",
      "icon": "📸",
      "x": 880,
      "y": 100,
      "w": 140
    },
    {
      "id": "aof",
      "label": "appendonly.aof",
      "sub": "fsync everysec",
      "icon": "📒",
      "w": 170,
      "x": 640,
      "y": 400
    },
    {
      "id": "boot",
      "label": "Restart",
      "sub": "replay",
      "icon": "🔄",
      "x": 880,
      "y": 400,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "RDB snapshot",
      "steps": [
        {
          "from": "client",
          "to": "redis",
          "label": "10,000 cart writes in 60 s",
          "note": "The save rule triggers a background snapshot.",
          "vars": {
            "Last_snapshot": "21:00",
            "Writes_since": "0"
          }
        },
        {
          "from": "redis",
          "to": "child",
          "label": "fork()",
          "note": "A child process sees a frozen copy of memory."
        },
        {
          "from": "child",
          "to": "rdb",
          "label": "write dump.rdb",
          "note": "A compact file, good for backups."
        },
        {
          "at": "rdb",
          "label": "crash at 21:04",
          "note": "Restoring from the 21:00 snapshot loses 4 minutes of cart changes.",
          "kind": "warn",
          "vars": {
            "Writes_since": "4 min lost"
          }
        }
      ]
    },
    {
      "name": "AOF log",
      "steps": [
        {
          "from": "client",
          "to": "redis",
          "label": "HSET cart:ravi biryani 2",
          "note": "Ravi adds 2 biryanis.",
          "vars": {
            "Lost_on_crash": "at most 1 s"
          }
        },
        {
          "from": "redis",
          "to": "aof",
          "label": "append the command",
          "note": "Every write is appended and flushed once a second."
        },
        {
          "at": "redis",
          "label": "crash",
          "note": "The process dies."
        },
        {
          "from": "aof",
          "to": "boot",
          "label": "replay the log",
          "note": "On restart Redis replays the log. Ravi's cart is still there.",
          "kind": "ok"
        }
      ]
    }
  ]
};
