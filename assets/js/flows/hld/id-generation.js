FLOWS["hld/id-generation"] = {
  "title": "Snowflake ids generated independently on two machines",
  "nodes": [
    {
      "id": "w1",
      "label": "Worker 1",
      "sub": "machine id 1",
      "icon": "🖥️",
      "x": 110,
      "y": 110
    },
    {
      "id": "w2",
      "label": "Worker 2",
      "sub": "machine id 2",
      "icon": "🖥️",
      "x": 110,
      "y": 390
    },
    {
      "id": "clock",
      "label": "Clock",
      "sub": "ms since epoch",
      "icon": "⏱️",
      "x": 420,
      "y": 250
    },
    {
      "id": "id1",
      "label": "ID A",
      "sub": "ts | 1 | 0",
      "icon": "🆔",
      "x": 720,
      "y": 110
    },
    {
      "id": "id2",
      "label": "ID B",
      "sub": "ts | 2 | 0",
      "icon": "🆔",
      "x": 720,
      "y": 250
    },
    {
      "id": "id3",
      "label": "ID C",
      "sub": "ts | 1 | 1",
      "icon": "🆔",
      "x": 720,
      "y": 390
    },
    {
      "id": "db",
      "label": "Database index",
      "sub": "B-tree, append",
      "icon": "🗄️",
      "w": 160,
      "x": 910,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Generate",
      "steps": [
        {
          "from": "w1",
          "to": "clock",
          "label": "now = 1734000000123",
          "note": "41 bits of milliseconds."
        },
        {
          "from": "w1",
          "to": "id1",
          "label": "(ts<<22) | (1<<12) | seq 0",
          "kind": "ok",
          "note": "No network call, no central server."
        },
        {
          "from": "w2",
          "to": "id2",
          "label": "same ms, machine 2",
          "kind": "ok",
          "note": "A different machine id guarantees uniqueness."
        },
        {
          "from": "w1",
          "to": "id3",
          "label": "same ms, seq 1",
          "kind": "ok",
          "note": "Up to 4,096 ids per ms per worker."
        },
        {
          "from": "id1",
          "to": "db",
          "label": "insert",
          "note": "Ids roughly increase with time…"
        },
        {
          "from": "id3",
          "to": "db",
          "label": "insert",
          "kind": "ok",
          "note": "…so B-tree inserts append to the right edge (good locality, unlike UUIDv4)."
        }
      ]
    },
    {
      "name": "Clock rollback",
      "steps": [
        {
          "from": "clock",
          "to": "w1",
          "label": "NTP moves clock back 5 ms",
          "kind": "err",
          "note": "Reusing old timestamps could create duplicates."
        },
        {
          "at": "w1",
          "label": "now < lastTs → wait / refuse",
          "kind": "warn",
          "note": "The generator blocks until time passes lastTs (or fails fast and alerts)."
        }
      ]
    }
  ]
};
