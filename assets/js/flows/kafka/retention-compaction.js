FLOWS["kafka/retention-compaction"] = {
  "title": "Delete policy drops old segments; compaction keeps latest per key",
  "nodes": [
    {
      "id": "s1",
      "label": "segment 1",
      "sub": "8 days old",
      "icon": "🗂️",
      "x": 120,
      "y": 100
    },
    {
      "id": "s2",
      "label": "segment 2",
      "sub": "3 days old",
      "icon": "🗂️",
      "x": 120,
      "y": 250
    },
    {
      "id": "act",
      "label": "active segment",
      "sub": "being written",
      "icon": "✍️",
      "w": 170,
      "x": 120,
      "y": 400
    },
    {
      "id": "cleaner",
      "label": "Log cleaner",
      "sub": "background",
      "icon": "🧹",
      "x": 450,
      "y": 250
    },
    {
      "id": "before",
      "label": "k1=A k2=B k1=C k2=null",
      "sub": "before compaction",
      "icon": "📜",
      "w": 230,
      "x": 800,
      "y": 120
    },
    {
      "id": "after",
      "label": "k1=C",
      "sub": "after (k2 tombstoned)",
      "icon": "✨",
      "w": 200,
      "x": 800,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Delete (7 days)",
      "steps": [
        {
          "from": "cleaner",
          "to": "s1",
          "label": "older than retention.ms",
          "kind": "warn",
          "note": "Whole closed segments past retention are deleted."
        },
        {
          "at": "s1",
          "label": "deleted",
          "kind": "err",
          "note": "Consumers further behind than 7 days lose this data."
        },
        {
          "at": "s2",
          "label": "kept",
          "kind": "ok",
          "note": "Newer segments stay."
        },
        {
          "at": "act",
          "label": "never cleaned",
          "note": "The active segment is only cleaned after it rolls."
        }
      ]
    },
    {
      "name": "Compact",
      "steps": [
        {
          "from": "cleaner",
          "to": "before",
          "label": "scan closed segments",
          "note": "Cleanup.policy=compact"
        },
        {
          "at": "before",
          "label": "k1=A superseded by k1=C",
          "note": "Older values for a key are dropped."
        },
        {
          "at": "before",
          "label": "k2=null is a tombstone",
          "kind": "warn",
          "note": "Null value means delete key k2."
        },
        {
          "from": "cleaner",
          "to": "after",
          "label": "latest value per key",
          "kind": "ok",
          "note": "A new consumer can rebuild current state by reading from the start."
        }
      ]
    }
  ]
};
