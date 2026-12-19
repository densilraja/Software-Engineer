FLOWS["java/wrappers"] = {
  "title": "Autoboxing, the Integer cache and unboxing null",
  "nodes": [
    {
      "id": "code",
      "label": "Your code",
      "sub": "Integer a = 127",
      "icon": "⌨️",
      "w": 170,
      "x": 120,
      "y": 120
    },
    {
      "id": "valueof",
      "label": "Integer.valueOf()",
      "sub": "autoboxing",
      "icon": "📦",
      "w": 180,
      "x": 330,
      "y": 260
    },
    {
      "id": "c127",
      "label": "Integer(127)",
      "sub": "cached, shared",
      "icon": "♻️",
      "w": 160,
      "x": 600,
      "y": 120
    },
    {
      "id": "c5",
      "label": "Integer(5)",
      "sub": "cached",
      "icon": "♻️",
      "w": 140,
      "x": 850,
      "y": 120
    },
    {
      "id": "n1",
      "label": "Integer(128) #1",
      "sub": "new object",
      "icon": "🆕",
      "w": 170,
      "x": 620,
      "y": 330
    },
    {
      "id": "n2",
      "label": "Integer(128) #2",
      "sub": "new object",
      "icon": "🆕",
      "w": 170,
      "x": 860,
      "y": 330
    },
    {
      "id": "map",
      "label": "map.get(\"pen\")",
      "sub": "returns null",
      "icon": "🗺️",
      "w": 170,
      "x": 120,
      "y": 440
    },
    {
      "id": "unbox",
      "label": "intValue()",
      "sub": "unboxing",
      "icon": "📭",
      "w": 150,
      "x": 420,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Cache and ==",
      "steps": [
        {
          "from": "code",
          "to": "valueof",
          "label": "Integer a = 127",
          "note": "Assigning an int to an Integer compiles to Integer.valueOf(127).",
          "code": "Integer a = 127;  // Integer.valueOf(127)"
        },
        {
          "from": "valueof",
          "to": "c127",
          "label": "in cache range",
          "kind": "ok",
          "note": "127 is in -128..127, so the pre-created cached object is returned."
        },
        {
          "from": "code",
          "to": "valueof",
          "label": "Integer b = 127",
          "note": "Another 127…"
        },
        {
          "from": "valueof",
          "to": "c127",
          "label": "same object",
          "kind": "ok",
          "note": "…gets the SAME object, so a == b is true.",
          "vars": {
            "a_same_as_b": "true"
          }
        },
        {
          "from": "code",
          "to": "valueof",
          "label": "Integer c = 128",
          "note": "Now 128, outside the cache.",
          "code": "Integer c = 128, d = 128;\nc == d       // false\nc.equals(d)  // true"
        },
        {
          "from": "valueof",
          "to": "n1",
          "label": "new Integer",
          "kind": "warn",
          "note": "A new object is allocated…"
        },
        {
          "from": "valueof",
          "to": "n2",
          "label": "new Integer",
          "kind": "warn",
          "note": "…and another for d.",
          "vars": {
            "c_same_as_d": "false"
          }
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "equals() → true",
          "kind": "ok",
          "note": "Always compare wrappers with equals() or unbox first.",
          "vars": {
            "c_equals_d": "true"
          }
        }
      ]
    },
    {
      "name": "Unboxing null",
      "steps": [
        {
          "from": "code",
          "to": "map",
          "label": "int qty = stock.get(\"pen\")",
          "note": "The key isn't in the map, so get() returns null.",
          "code": "int qty = stock.get(\"pen\");",
          "vars": {
            "get": "null"
          }
        },
        {
          "from": "map",
          "to": "unbox",
          "label": "null.intValue()",
          "kind": "err",
          "note": "Assigning to an int forces unboxing, which calls intValue() on null…"
        },
        {
          "at": "unbox",
          "label": "NullPointerException",
          "kind": "err",
          "note": "…and throws an NPE.",
          "vars": {
            "Result": "NullPointerException"
          }
        }
      ]
    }
  ]
};
