FLOWS["nosql/sql-vs-nosql-cap"] = {
  "title": "CAP theorem during a network partition",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "write x=2",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "n1",
      "label": "Node 1",
      "sub": "has x=2",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "n2",
      "label": "Node 2",
      "sub": "isolated (x=1)",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Partition (CP)",
      "steps": [
        {
          "from": "c",
          "to": "n1",
          "label": "write x=2",
          "note": "Link between Node 1 and Node 2 is severed.",
          "vars": {
            "Node_1": "x 2"
          }
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "sync failed!",
          "kind": "err",
          "note": "Node 1 cannot replicate x=2 to Node 2.",
          "vars": {
            "Node_2": "x 1 (not synced)"
          }
        },
        {
          "at": "n2",
          "label": "reject read (503)",
          "kind": "err",
          "note": "CP refuses stale reads to protect consistency.",
          "vars": {
            "Result": "503"
          }
        }
      ]
    },
    {
      "name": "Partition (AP)",
      "steps": [
        {
          "at": "n2",
          "label": "return stale x=1",
          "kind": "warn",
          "note": "AP stays available and serves x=1 until the partition heals.",
          "vars": {
            "Result": "x 1 (stale)"
          }
        }
      ]
    }
  ]
};
