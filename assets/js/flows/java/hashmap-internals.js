FLOWS["java/hashmap-internals"] = {
  "title": "Inside map.put(\"pen\", 10)",
  "nodes": [
    {
      "id": "put",
      "label": "put(key, value)",
      "icon": "⌨️",
      "w": 160,
      "x": 110,
      "y": 80
    },
    {
      "id": "hash",
      "label": "hash()",
      "sub": "h ^ (h >>> 16)",
      "icon": "#️⃣",
      "w": 160,
      "x": 110,
      "y": 230
    },
    {
      "id": "index",
      "label": "index",
      "sub": "hash & (n - 1)",
      "icon": "🎯",
      "w": 160,
      "x": 360,
      "y": 230
    },
    {
      "id": "resize",
      "label": "resize()",
      "sub": "16 → 32 buckets",
      "icon": "📈",
      "w": 160,
      "x": 360,
      "y": 440
    },
    {
      "id": "b3",
      "label": "bucket 3",
      "sub": "pen=10 → ink=4",
      "icon": "🪣",
      "w": 170,
      "x": 690,
      "y": 90
    },
    {
      "id": "b7",
      "label": "bucket 7",
      "sub": "empty",
      "icon": "🪣",
      "w": 150,
      "x": 690,
      "y": 240
    },
    {
      "id": "tree",
      "label": "bucket 12",
      "sub": "> 8 nodes → red-black tree",
      "icon": "🌳",
      "w": 220,
      "x": 750,
      "y": 410
    },
    {
      "id": "eq",
      "label": "equals()",
      "sub": "same key?",
      "icon": "⚖️",
      "w": 140,
      "x": 900,
      "y": 240
    }
  ],
  "scenarios": [
    {
      "name": "put new key",
      "steps": [
        {
          "from": "put",
          "to": "hash",
          "label": "\"pen\".hashCode()",
          "note": "Get the key's hashCode and spread its high bits into the low bits.",
          "code": "static int hash(Object k) {\n  int h;\n  return k == null ? 0 : (h = k.hashCode()) ^ (h >>> 16);\n}"
        },
        {
          "from": "hash",
          "to": "index",
          "label": "hash & 15",
          "note": "With 16 buckets, index = hash & 15.",
          "vars": {
            "Index": "7 of 16"
          }
        },
        {
          "from": "index",
          "to": "b7",
          "label": "bucket 7 empty",
          "kind": "ok",
          "note": "The bucket is empty, so a new Node(hash, key, value, next=null) goes straight in.",
          "vars": {
            "Size": "1"
          }
        }
      ]
    },
    {
      "name": "Treeify & resize",
      "steps": [
        {
          "at": "tree",
          "label": "9th node in one bucket",
          "kind": "warn",
          "note": "With many collisions a chain gets long (O(n) lookups)."
        },
        {
          "at": "tree",
          "label": "treeify (table ≥ 64)",
          "kind": "ok",
          "note": "Past 8 nodes, Java 8+ converts the bucket into a red-black tree: worst case O(log n).",
          "vars": {
            "Bucket_12": "tree"
          }
        },
        {
          "from": "index",
          "to": "resize",
          "label": "size 13 > 16 × 0.75",
          "kind": "warn",
          "note": "When size exceeds capacity × load factor (12 for 16 buckets), the table doubles.",
          "vars": {
            "Buckets": "32"
          }
        },
        {
          "from": "resize",
          "to": "b3",
          "label": "redistribute",
          "note": "Each entry either stays at its index or moves to index + 16, decided by a single bit."
        }
      ]
    },
    {
      "name": "Collision & update",
      "steps": [
        {
          "from": "put",
          "to": "hash",
          "label": "put(\"ink\", 4)",
          "note": "Another key."
        },
        {
          "from": "index",
          "to": "b3",
          "label": "bucket 3 (occupied)",
          "kind": "warn",
          "note": "It maps to bucket 3, which already holds \"pen\": a collision.",
          "vars": {
            "Bucket_3": "pen, ink"
          }
        },
        {
          "from": "b3",
          "to": "eq",
          "label": "compare hash + equals",
          "note": "The chain is walked: same hash AND equals()?"
        },
        {
          "from": "eq",
          "to": "b3",
          "label": "append to chain",
          "kind": "ok",
          "note": "…so a new node is linked at the tail: pen → ink.",
          "vars": {
            "Size": "2"
          }
        },
        {
          "from": "put",
          "to": "b3",
          "label": "put(\"pen\", 12)",
          "note": "Now put an EXISTING key."
        },
        {
          "from": "b3",
          "to": "eq",
          "label": "equals(\"pen\") → true",
          "kind": "ok",
          "note": "Match found: the value is REPLACED (10 → 12), the old value is returned and size doesn't change.",
          "vars": {
            "pen": "12 (was 10)"
          }
        }
      ]
    }
  ]
};
