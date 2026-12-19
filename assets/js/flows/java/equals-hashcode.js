FLOWS["java/equals-hashcode"] = {
  "title": "HashSet.contains(): hashCode picks the bucket, equals confirms",
  "nodes": [
    {
      "id": "caller",
      "label": "Caller",
      "sub": "set.contains(new Point(1,2))",
      "icon": "⌨️",
      "w": 230,
      "x": 140,
      "y": 100
    },
    {
      "id": "hash",
      "label": "hashCode()",
      "sub": "Objects.hash(x, y)",
      "icon": "#️⃣",
      "w": 180,
      "x": 140,
      "y": 260
    },
    {
      "id": "equals",
      "label": "equals()",
      "sub": "compare x and y",
      "icon": "⚖️",
      "w": 170,
      "x": 140,
      "y": 420
    },
    {
      "id": "b0",
      "label": "bucket 0",
      "icon": "🪣",
      "x": 620,
      "y": 80,
      "w": 140
    },
    {
      "id": "b5",
      "label": "bucket 5",
      "sub": "Point(1,2)",
      "icon": "🪣",
      "x": 620,
      "y": 260,
      "w": 150
    },
    {
      "id": "b9",
      "label": "bucket 9",
      "icon": "🪣",
      "x": 620,
      "y": 440,
      "w": 140
    },
    {
      "id": "result",
      "label": "Result",
      "icon": "📤",
      "x": 870,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Mutable key ✗",
      "steps": [
        {
          "from": "caller",
          "to": "b5",
          "label": "add(p) with p=(1,2)",
          "note": "A mutable point is stored in bucket 5.",
          "vars": {
            "Bucket": "5"
          }
        },
        {
          "at": "caller",
          "label": "p.setX(5)",
          "kind": "warn",
          "note": "Then its field changes, so its hashCode changes."
        },
        {
          "from": "hash",
          "to": "b0",
          "label": "new hash → bucket 0",
          "kind": "err",
          "note": "Contains(p) now looks in bucket 0…",
          "vars": {
            "Looked_in": "bucket 0"
          }
        },
        {
          "from": "b0",
          "to": "result",
          "label": "false",
          "kind": "err",
          "note": "…while the entry is stranded in bucket 5 forever.",
          "vars": {
            "contains": "false"
          }
        }
      ]
    },
    {
      "name": "Both overridden ✓",
      "steps": [
        {
          "from": "caller",
          "to": "hash",
          "label": "hashCode()",
          "note": "First the set computes the hash of the object you're looking for.",
          "code": "@Override public int hashCode() { return Objects.hash(x, y); }"
        },
        {
          "from": "hash",
          "to": "b5",
          "label": "hash → bucket 5",
          "note": "The hash (spread and masked by table size) selects ONE bucket.",
          "vars": {
            "Bucket": "5"
          }
        },
        {
          "from": "b5",
          "to": "equals",
          "label": "candidate Point(1,2)",
          "note": "Inside the bucket, entries are compared with equals()."
        },
        {
          "at": "equals",
          "label": "x==1 && y==2 → true",
          "kind": "ok",
          "note": "Same field values: logically equal.",
          "code": "return o instanceof Point p && x == p.x && y == p.y;",
          "vars": {
            "Equal": "true"
          }
        },
        {
          "from": "equals",
          "to": "result",
          "label": "true",
          "kind": "ok",
          "note": "Found.",
          "vars": {
            "contains": "true"
          }
        }
      ]
    },
    {
      "name": "Only equals overridden ✗",
      "steps": [
        {
          "from": "caller",
          "to": "hash",
          "label": "Object.hashCode()",
          "kind": "warn",
          "note": "Without overriding hashCode, two equal points get unrelated identity hashes."
        },
        {
          "from": "hash",
          "to": "b9",
          "label": "hash → bucket 9",
          "kind": "err",
          "note": "The lookup goes to the WRONG bucket (the stored point sits in bucket 5).",
          "vars": {
            "Looked_in": "bucket 9"
          }
        },
        {
          "at": "b9",
          "label": "empty",
          "kind": "err",
          "note": "Equals() is never even called, because there is nothing in this bucket to compare against."
        },
        {
          "from": "b9",
          "to": "result",
          "label": "false",
          "kind": "err",
          "note": "Contains() returns false and add() would store a duplicate.",
          "vars": {
            "contains": "false"
          }
        }
      ]
    }
  ]
};
