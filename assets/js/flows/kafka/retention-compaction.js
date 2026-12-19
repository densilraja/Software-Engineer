FLOWS["kafka/retention-compaction"] = {
  "title": "Keeping 7 days of order events vs only the latest rider location",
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
      "label": "rider-locations",
      "sub": "r1=A r2=B r1=C r2=null",
      "icon": "📜",
      "w": 230,
      "x": 800,
      "y": 120
    },
    {
      "id": "after",
      "label": "after compaction",
      "sub": "r1=C",
      "icon": "✨",
      "w": 200,
      "x": 800,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Delete policy: order-events (7 days)",
      "steps": [
        {
          "from": "cleaner",
          "to": "s1",
          "label": "older than 7 days",
          "note": "Last week's order events are in segment 1, past retention.ms.",
          "vars": {
            "Policy": "delete",
            "Retention": "7 days"
          }
        },
        {
          "at": "s1",
          "label": "deleted",
          "note": "Whole segments are removed. A consumer more than 7 days behind misses them.",
          "kind": "warn"
        },
        {
          "at": "s2",
          "label": "kept",
          "note": "This week's orders stay."
        },
        {
          "at": "act",
          "label": "still being written",
          "note": "The active segment is never cleaned until it rolls over."
        }
      ]
    },
    {
      "name": "Compact policy: rider-locations",
      "steps": [
        {
          "from": "cleaner",
          "to": "before",
          "label": "scan old segments",
          "note": "Each rider sends a location every few seconds. Only the latest matters.",
          "vars": {
            "Policy": "compact",
            "Keys": "2"
          }
        },
        {
          "at": "before",
          "label": "r1=A replaced by r1=C",
          "note": "Rider Arjun's old positions are dropped."
        },
        {
          "at": "before",
          "label": "r2=null is a tombstone",
          "note": "Rider r2 logged off, so null means delete r2.",
          "vars": {
            "Keys": "1"
          }
        },
        {
          "from": "cleaner",
          "to": "after",
          "label": "latest per rider",
          "note": "A new map service can read from the start and get each rider's current location quickly.",
          "kind": "ok"
        }
      ]
    }
  ]
};
