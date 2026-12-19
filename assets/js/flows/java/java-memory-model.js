FLOWS["java/java-memory-model"] = {
  "title": "Two kitchen threads and a \"sold out\" flag",
  "nodes": [
    {
      "id": "w",
      "label": "Writer thread",
      "sub": "owner app",
      "icon": "✍️",
      "x": 120,
      "y": 260
    },
    {
      "id": "cache1",
      "label": "Core 1 cache",
      "sub": "soldOut = true",
      "icon": "🧊",
      "x": 370,
      "y": 120
    },
    {
      "id": "mem",
      "label": "Main memory",
      "sub": "shared",
      "icon": "🧠",
      "x": 620,
      "y": 260
    },
    {
      "id": "cache2",
      "label": "Core 2 cache",
      "sub": "soldOut = false",
      "icon": "🧊",
      "x": 370,
      "y": 420
    },
    {
      "id": "r",
      "label": "Reader thread",
      "sub": "checkout",
      "icon": "👀",
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Without volatile",
      "steps": [
        {
          "from": "w",
          "to": "cache1",
          "label": "soldOut = true",
          "note": "The write stays in core 1's cache for now.",
          "vars": {
            "Writer_sees": "true",
            "Reader_sees": "false"
          }
        },
        {
          "from": "r",
          "to": "cache2",
          "label": "read soldOut",
          "note": "Core 2 still has the old value.",
          "kind": "warn",
          "vars": {
            "Result": "Ravi can still order a sold-out Biryani"
          }
        }
      ]
    },
    {
      "name": "With volatile",
      "steps": [
        {
          "from": "w",
          "to": "mem",
          "label": "volatile write",
          "note": "Flushed and ordered: a happens-before edge.",
          "vars": {
            "Writer_sees": "true"
          }
        },
        {
          "from": "mem",
          "to": "cache2",
          "label": "invalidate",
          "note": "The old cached copy is dropped."
        },
        {
          "from": "r",
          "to": "mem",
          "label": "volatile read",
          "note": "Sees true and every write made before it.",
          "kind": "ok",
          "vars": {
            "Reader_sees": "true",
            "Result": "sold out shown"
          },
          "code": "private volatile boolean soldOut;\nvoid markSoldOut() { soldOut = true; }      // writer\nboolean canOrder() { return !soldOut; }     // reader",
          "lang": "java"
        }
      ]
    }
  ]
};
