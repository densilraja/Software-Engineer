FLOWS["java/strings"] = {
  "title": "String literals, the String Pool and immutability",
  "groups": [
    {
      "label": "String Pool (inside the heap)",
      "x": 430,
      "y": 20,
      "w": 300,
      "h": 230
    },
    {
      "label": "Rest of the heap",
      "x": 430,
      "y": 270,
      "w": 550,
      "h": 240
    }
  ],
  "nodes": [
    {
      "id": "a",
      "label": "a = \"java\"",
      "icon": "🔗",
      "w": 150,
      "x": 120,
      "y": 70
    },
    {
      "id": "b",
      "label": "b = \"java\"",
      "icon": "🔗",
      "w": 150,
      "x": 120,
      "y": 190
    },
    {
      "id": "c",
      "label": "c = new String(…)",
      "icon": "🔗",
      "w": 180,
      "x": 120,
      "y": 330
    },
    {
      "id": "s",
      "label": "s = \"hello\"",
      "icon": "🔗",
      "w": 150,
      "x": 120,
      "y": 450
    },
    {
      "id": "pooled",
      "label": "\"java\"",
      "sub": "one shared object",
      "icon": "📌",
      "w": 170,
      "x": 580,
      "y": 130
    },
    {
      "id": "heapjava",
      "label": "\"java\" copy",
      "sub": "separate object",
      "icon": "🧾",
      "w": 160,
      "x": 560,
      "y": 340
    },
    {
      "id": "hello",
      "label": "\"hello\"",
      "sub": "unchanged",
      "icon": "🧾",
      "w": 140,
      "x": 560,
      "y": 450
    },
    {
      "id": "upper",
      "label": "\"HELLO\"",
      "sub": "new object",
      "icon": "🆕",
      "w": 140,
      "x": 850,
      "y": 450
    },
    {
      "id": "sb",
      "label": "StringBuilder",
      "sub": "one growable buffer",
      "icon": "🧱",
      "w": 180,
      "x": 860,
      "y": 130
    }
  ],
  "scenarios": [
    {
      "name": "Pool & ==",
      "steps": [
        {
          "from": "a",
          "to": "pooled",
          "label": "literal",
          "note": "The literal \"java\" is placed in the String Pool once.",
          "code": "String a = \"java\";"
        },
        {
          "from": "b",
          "to": "pooled",
          "label": "same literal → reused",
          "kind": "ok",
          "note": "A second identical literal reuses the pooled object.",
          "code": "String b = \"java\";  // a == b → true"
        },
        {
          "from": "c",
          "to": "heapjava",
          "label": "new String(\"java\")",
          "kind": "warn",
          "note": "New always creates a separate object, so a == c is false even though a.equals(c) is true.",
          "code": "String c = new String(\"java\");\na == c       // false\na.equals(c)  // true"
        },
        {
          "from": "heapjava",
          "to": "pooled",
          "label": "c.intern()",
          "kind": "ok",
          "note": "Intern() returns the pooled instance."
        }
      ]
    },
    {
      "name": "Immutability",
      "steps": [
        {
          "from": "s",
          "to": "hello",
          "label": "s = \"hello\"",
          "note": "S points to \"hello\"."
        },
        {
          "from": "hello",
          "to": "upper",
          "label": "s.toUpperCase()",
          "note": "\"Modifying\" methods never change the original; they build a NEW String.",
          "code": "s.toUpperCase();      // result thrown away\ns = s.toUpperCase();  // reassign to keep it"
        },
        {
          "at": "hello",
          "label": "still \"hello\"",
          "kind": "ok",
          "note": "The original object is unchanged."
        },
        {
          "from": "s",
          "to": "upper",
          "label": "s = s.toUpperCase()",
          "kind": "ok",
          "note": "Only reassigning the variable makes s point to the new text."
        }
      ]
    },
    {
      "name": "Concatenation in loops",
      "steps": [
        {
          "from": "s",
          "to": "hello",
          "label": "result += w (×1000)",
          "kind": "err",
          "note": "Each += in a loop copies the whole string into a new object: O(n²) time and lots of garbage."
        },
        {
          "from": "s",
          "to": "sb",
          "label": "sb.append(w)",
          "kind": "ok",
          "note": "StringBuilder appends into one resizable buffer: O(n).",
          "code": "StringBuilder sb = new StringBuilder();\nfor (String w : words) sb.append(w);\nString r = sb.toString();"
        },
        {
          "from": "sb",
          "to": "upper",
          "label": "toString()",
          "kind": "ok",
          "note": "One final String at the end."
        }
      ]
    }
  ]
};
