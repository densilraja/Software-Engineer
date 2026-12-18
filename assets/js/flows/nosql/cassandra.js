FLOWS["nosql/cassandra"] = {
  "title": "Cassandra write path (LSM tree)",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "INSERT msg",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "co",
      "label": "Coordinator",
      "sub": "any node",
      "icon": "🔀",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "cl",
      "label": "CommitLog",
      "sub": "seq disk WAL",
      "icon": "💾",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "mt",
      "label": "Memtable",
      "sub": "in RAM",
      "icon": "⚡",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 355
    },
    {
      "id": "ss",
      "label": "SSTable",
      "sub": "immutable disk",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Fast write",
      "steps": [
        {
          "from": "c",
          "to": "co",
          "label": "INSERT (QUORUM)",
          "note": "Any node can act as coordinator; it hashes the partition key."
        },
        {
          "from": "co",
          "to": [
            "cl",
            "mt"
          ],
          "label": "append + RAM",
          "kind": "ok",
          "note": "Sequential CommitLog write + Memtable update — acked immediately!"
        },
        {
          "from": "mt",
          "to": "ss",
          "label": "async flush",
          "note": "Later, Memtable flushes to sorted, immutable SSTables."
        }
      ]
    }
  ]
};
