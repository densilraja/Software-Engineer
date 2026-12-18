FLOWS["hld/consistency-models"] = {
  "title": "Quorum writes and reads with N=3",
  "nodes": [
    {
      "id": "writer",
      "label": "Writer",
      "sub": "likes = 101",
      "icon": "✍️",
      "x": 100,
      "y": 120
    },
    {
      "id": "reader",
      "label": "Reader",
      "sub": "reads likes",
      "icon": "👓",
      "x": 100,
      "y": 390
    },
    {
      "id": "coord",
      "label": "Coordinator",
      "sub": "W=2, R=2",
      "icon": "🎛️",
      "w": 160,
      "x": 380,
      "y": 250
    },
    {
      "id": "r1",
      "label": "Replica 1",
      "sub": "v=101",
      "icon": "🗄️",
      "x": 720,
      "y": 80
    },
    {
      "id": "r2",
      "label": "Replica 2",
      "sub": "v=101",
      "icon": "🗄️",
      "x": 720,
      "y": 250
    },
    {
      "id": "r3",
      "label": "Replica 3",
      "sub": "v=100 (stale)",
      "icon": "🗄️",
      "w": 160,
      "x": 720,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Quorum (W+R>N)",
      "steps": [
        {
          "from": "writer",
          "to": "coord",
          "label": "write 101",
          "note": "N=3 replicas."
        },
        {
          "from": "coord",
          "to": [
            "r1",
            "r2"
          ],
          "label": "replicate",
          "note": "Replica 3 is slow."
        },
        {
          "from": "coord",
          "to": "writer",
          "label": "ack after 2 (W=2)",
          "kind": "ok",
          "note": "The write succeeds once a quorum stores it."
        },
        {
          "from": "reader",
          "to": "coord",
          "label": "read",
          "note": "Read from 2 replicas (R=2)."
        },
        {
          "from": "coord",
          "to": [
            "r2",
            "r3"
          ],
          "label": "ask 2 replicas",
          "note": "Even if one is stale, 2+2 > 3 guarantees overlap with a replica that has 101."
        },
        {
          "from": "coord",
          "to": "reader",
          "label": "101 (newest version)",
          "kind": "ok",
          "note": "The coordinator returns the newest and read-repairs replica 3."
        }
      ]
    },
    {
      "name": "Eventual (R=1)",
      "steps": [
        {
          "from": "reader",
          "to": "coord",
          "label": "read, R=1",
          "note": "Fastest setting."
        },
        {
          "from": "coord",
          "to": "r3",
          "label": "ask nearest",
          "note": "Happens to be the stale replica."
        },
        {
          "from": "coord",
          "to": "reader",
          "label": "100",
          "kind": "warn",
          "note": "Stale but available and fast; fine for a like counter, not for a bank balance."
        }
      ]
    }
  ]
};
