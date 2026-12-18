FLOWS["redis/persistence"] = {
  "title": "RDB snapshot via fork and AOF append log",
  "nodes": [
    {
      "id": "client",
      "label": "Clients",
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
      "name": "RDB",
      "steps": [
        {
          "from": "client",
          "to": "redis",
          "label": "10,000 writes in 60s",
          "note": "A save rule triggers BGSAVE."
        },
        {
          "from": "redis",
          "to": "child",
          "label": "fork()",
          "note": "The child sees a frozen view of memory via copy-on-write."
        },
        {
          "from": "child",
          "to": "rdb",
          "label": "write snapshot",
          "kind": "ok",
          "note": "Compact file, ideal for backups and fast restarts."
        },
        {
          "at": "rdb",
          "label": "crash later → lose writes since snapshot",
          "kind": "warn",
          "note": "RDB alone can lose minutes of data."
        }
      ]
    },
    {
      "name": "AOF",
      "steps": [
        {
          "from": "client",
          "to": "redis",
          "label": "SET / INCR …",
          "note": "SET / INCR …"
        },
        {
          "from": "redis",
          "to": "aof",
          "label": "append command",
          "note": "Every write command is appended; fsync once per second."
        },
        {
          "at": "redis",
          "label": "crash",
          "kind": "err",
          "note": "Crash"
        },
        {
          "from": "aof",
          "to": "boot",
          "label": "replay log",
          "kind": "ok",
          "note": "On restart the log is replayed; at most ~1 s of writes lost."
        }
      ]
    }
  ]
};
