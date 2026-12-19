FLOWS["hld/id-generation"] = {
  "title": "Making unique order ids on two servers with no coordination",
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
      "label": "order id A",
      "sub": "ts | 1 | 0",
      "icon": "🆔",
      "x": 720,
      "y": 110
    },
    {
      "id": "id2",
      "label": "order id B",
      "sub": "ts | 2 | 0",
      "icon": "🆔",
      "x": 720,
      "y": 250
    },
    {
      "id": "id3",
      "label": "order id C",
      "sub": "ts | 1 | 1",
      "icon": "🆔",
      "x": 720,
      "y": 390
    },
    {
      "id": "db",
      "label": "orders table",
      "sub": "B-tree",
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
          "note": "41 bits of milliseconds since a custom start date.",
          "vars": {
            "Machine": "1",
            "Seq": "0"
          }
        },
        {
          "from": "w1",
          "to": "id1",
          "label": "time + machine 1 + seq 0",
          "note": "Ravi's order id is made with no network call and no central server."
        },
        {
          "from": "w2",
          "to": "id2",
          "label": "same ms, machine 2",
          "note": "Another order on server 2 in the same millisecond. A different machine id keeps it unique."
        },
        {
          "from": "w1",
          "to": "id3",
          "label": "same ms, seq 1",
          "note": "Server 1's next order in that millisecond. Up to 4,096 per ms per server.",
          "vars": {
            "Seq": "1"
          }
        },
        {
          "from": "id1",
          "to": "db",
          "label": "insert",
          "note": "Ids grow with time..."
        },
        {
          "from": "id3",
          "to": "db",
          "label": "insert",
          "note": "...so new rows go at the right edge of the index. Fast inserts, and ids sort by time.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Clock goes back",
      "steps": [
        {
          "from": "clock",
          "to": "w1",
          "label": "NTP moves clock back 5 ms",
          "note": "Reusing an old timestamp could create a duplicate id.",
          "kind": "warn"
        },
        {
          "at": "w1",
          "label": "wait until time passes the last one",
          "note": "The generator pauses 5 ms (or fails fast) instead of risking a duplicate.",
          "kind": "ok"
        }
      ]
    }
  ]
};
