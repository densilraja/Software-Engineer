FLOWS["java/classes-objects"] = {
  "title": "new BankAccount(): from class blueprint to object on the heap",
  "nodes": [
    {
      "id": "cls",
      "label": "BankAccount.class",
      "sub": "blueprint · Metaspace",
      "icon": "📐",
      "w": 180,
      "x": 120,
      "y": 110
    },
    {
      "id": "code",
      "label": "main()",
      "sub": "your code",
      "icon": "⌨️",
      "x": 120,
      "y": 300
    },
    {
      "id": "gc",
      "label": "Garbage Collector",
      "sub": "frees unreachable",
      "icon": "🧹",
      "w": 170,
      "x": 120,
      "y": 450
    },
    {
      "id": "a",
      "label": "a",
      "sub": "reference",
      "icon": "🔗",
      "w": 120,
      "x": 400,
      "y": 110
    },
    {
      "id": "b",
      "label": "b",
      "sub": "reference",
      "icon": "🔗",
      "w": 120,
      "x": 400,
      "y": 250
    },
    {
      "id": "c",
      "label": "c",
      "sub": "reference",
      "icon": "🔗",
      "w": 120,
      "x": 400,
      "y": 390
    },
    {
      "id": "obj1",
      "label": "BankAccount #1",
      "sub": "AC-1 · balance 500",
      "icon": "🏦",
      "w": 190,
      "x": 770,
      "y": 140
    },
    {
      "id": "obj2",
      "label": "BankAccount #2",
      "sub": "AC-2 · balance 900",
      "icon": "🏦",
      "w": 190,
      "x": 770,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Create & share objects",
      "steps": [
        {
          "from": "code",
          "to": "cls",
          "label": "new BankAccount(…)",
          "note": "The JVM loads the class once.",
          "code": "BankAccount a = new BankAccount(\"AC-1\", 500);"
        },
        {
          "from": "cls",
          "to": "obj1",
          "label": "allocate + defaults",
          "note": "Memory for one object is allocated on the heap."
        },
        {
          "at": "obj1",
          "label": "constructor runs",
          "note": "The constructor sets accountNo = \"AC-1\" and balance = 500.",
          "vars": {
            "AC_1_balance": "500"
          }
        },
        {
          "from": "obj1",
          "to": "a",
          "label": "reference",
          "kind": "ok",
          "note": "New returns a reference (think: address)."
        },
        {
          "from": "cls",
          "to": "obj2",
          "label": "second object",
          "note": "Another new creates a completely separate object with its own fields.",
          "code": "BankAccount b = new BankAccount(\"AC-2\", 900);",
          "vars": {
            "Objects": "2"
          }
        },
        {
          "from": "obj2",
          "to": "b",
          "label": "reference",
          "kind": "ok",
          "note": "B points to object #2."
        },
        {
          "from": "a",
          "to": "c",
          "label": "c = a",
          "kind": "warn",
          "note": "Assignment copies the reference, not the object.",
          "code": "BankAccount c = a;",
          "vars": {
            "References_to_1": "a, c"
          }
        },
        {
          "from": "c",
          "to": "obj1",
          "label": "c.deposit(100)",
          "note": "Changing the object through c…"
        },
        {
          "at": "obj1",
          "label": "balance = 600",
          "note": "…is visible through a too, because there is only one object.",
          "vars": {
            "AC_1_balance": "600"
          }
        }
      ]
    },
    {
      "name": "Object becomes garbage",
      "steps": [
        {
          "at": "b",
          "label": "b = null",
          "note": "The only reference to object #2 is removed.",
          "code": "b = null;",
          "vars": {
            "Object_2": "no references"
          }
        },
        {
          "from": "gc",
          "to": "obj2",
          "label": "unreachable → collect",
          "kind": "err",
          "note": "No reference from any GC root reaches object #2, so the garbage collector reclaims its memory.",
          "vars": {
            "Objects": "1"
          }
        },
        {
          "from": "a",
          "to": "obj1",
          "label": "still reachable",
          "kind": "ok",
          "note": "Object #1 survives because a and c still reference it."
        }
      ]
    }
  ]
};
