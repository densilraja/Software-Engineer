FLOWS["java/static-final"] = {
  "title": "static is shared by the class, final can't change",
  "nodes": [
    {
      "id": "loader",
      "label": "Class loading",
      "sub": "first use of Order",
      "icon": "📥",
      "w": 160,
      "x": 110,
      "y": 90
    },
    {
      "id": "cls",
      "label": "Order class",
      "sub": "static created = 0",
      "icon": "📐",
      "w": 180,
      "x": 330,
      "y": 170
    },
    {
      "id": "code",
      "label": "Your code",
      "sub": "new Order()",
      "icon": "⌨️",
      "x": 110,
      "y": 270,
      "w": 150
    },
    {
      "id": "o1",
      "label": "Order #1",
      "sub": "final id = 1",
      "icon": "🧾",
      "x": 640,
      "y": 100,
      "w": 150
    },
    {
      "id": "o2",
      "label": "Order #2",
      "sub": "final id = 2",
      "icon": "🧾",
      "x": 860,
      "y": 100,
      "w": 150
    },
    {
      "id": "o3",
      "label": "Order #3",
      "sub": "final id = 3",
      "icon": "🧾",
      "x": 750,
      "y": 250,
      "w": 150
    },
    {
      "id": "compiler",
      "label": "Compiler",
      "sub": "final checks",
      "icon": "⚙️",
      "x": 330,
      "y": 430
    },
    {
      "id": "list",
      "label": "final List names",
      "sub": "reference fixed",
      "icon": "📋",
      "w": 180,
      "x": 680,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "static: one copy per class",
      "steps": [
        {
          "from": "loader",
          "to": "cls",
          "label": "static { … }",
          "note": "The first time Order is used, the class loads and its static block runs, exactly once.",
          "code": "static { System.out.println(\"Order class loaded\"); }"
        },
        {
          "from": "code",
          "to": "cls",
          "label": "new Order()",
          "note": "Each constructor increments the SHARED static counter…",
          "code": "public Order() { id = ++created; }"
        },
        {
          "from": "cls",
          "to": "o1",
          "label": "id = 1",
          "kind": "ok",
          "note": "…and copies the value into its own final instance field.",
          "vars": {
            "created": "1"
          }
        },
        {
          "from": "cls",
          "to": "o2",
          "label": "id = 2",
          "kind": "ok",
          "note": "Second object: created is now 2 for everyone.",
          "vars": {
            "created": "2"
          }
        },
        {
          "from": "cls",
          "to": "o3",
          "label": "id = 3",
          "kind": "ok",
          "note": "Third object.",
          "vars": {
            "created": "3"
          }
        },
        {
          "from": "code",
          "to": "cls",
          "label": "Order.totalCreated()",
          "note": "Static methods are called on the class, no object needed.",
          "vars": {
            "totalCreated": "3"
          }
        }
      ]
    },
    {
      "name": "final",
      "steps": [
        {
          "from": "code",
          "to": "compiler",
          "label": "MAX = 4",
          "kind": "err",
          "note": "A final variable can be assigned only once.",
          "code": "final int MAX = 3;\nMAX = 4;  // ❌ cannot assign a value to final variable"
        },
        {
          "from": "code",
          "to": "list",
          "label": "names.add(\"Asha\")",
          "kind": "ok",
          "note": "But a final reference to a mutable object still allows changing the object.",
          "code": "final List<String> names = new ArrayList<>();\nnames.add(\"Asha\");  // ✅",
          "vars": {
            "names": "[Asha]"
          }
        },
        {
          "from": "code",
          "to": "compiler",
          "label": "names = new ArrayList<>()",
          "kind": "err",
          "note": "Pointing the final reference somewhere else is not allowed.",
          "vars": {
            "Result": "compile error"
          }
        },
        {
          "from": "code",
          "to": "compiler",
          "label": "class X extends String",
          "kind": "err",
          "note": "Final classes (String, Integer) can't be extended, and final methods can't be overridden."
        }
      ]
    }
  ]
};
