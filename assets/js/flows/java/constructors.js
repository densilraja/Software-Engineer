FLOWS["java/constructors"] = {
  "title": "What happens inside new Child(): initialisation order",
  "nodes": [
    {
      "id": "code",
      "label": "new Child()",
      "sub": "caller",
      "icon": "⌨️",
      "x": 110,
      "y": 260,
      "w": 140
    },
    {
      "id": "pstatic",
      "label": "Parent static {}",
      "sub": "once per class",
      "icon": "⚡",
      "w": 165,
      "x": 340,
      "y": 90
    },
    {
      "id": "cstatic",
      "label": "Child static {}",
      "sub": "once per class",
      "icon": "⚡",
      "w": 165,
      "x": 640,
      "y": 90
    },
    {
      "id": "heap",
      "label": "Heap memory",
      "sub": "fields = defaults",
      "icon": "🧱",
      "x": 340,
      "y": 260
    },
    {
      "id": "pinit",
      "label": "Parent fields + {}",
      "sub": "instance init",
      "icon": "🧩",
      "w": 170,
      "x": 340,
      "y": 430
    },
    {
      "id": "pctor",
      "label": "Parent()",
      "sub": "constructor body",
      "icon": "🏗️",
      "x": 640,
      "y": 430
    },
    {
      "id": "cinit",
      "label": "Child fields + {}",
      "sub": "instance init",
      "icon": "🧩",
      "w": 165,
      "x": 880,
      "y": 330
    },
    {
      "id": "cctor",
      "label": "Child()",
      "sub": "constructor body",
      "icon": "🏗️",
      "x": 880,
      "y": 200,
      "w": 140
    },
    {
      "id": "obj",
      "label": "Ready object",
      "sub": "reference returned",
      "icon": "✅",
      "w": 160,
      "x": 640,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Initialisation order",
      "steps": [
        {
          "from": "code",
          "to": "pstatic",
          "label": "load Parent class",
          "note": "Classes load on first use.",
          "code": "static { System.out.println(\"1. Parent static\"); }",
          "vars": {
            "Printed": "1 Parent static"
          }
        },
        {
          "from": "pstatic",
          "to": "cstatic",
          "label": "load Child class",
          "note": "Then Child's static blocks.",
          "vars": {
            "Printed": "2 Child static"
          }
        },
        {
          "from": "code",
          "to": "heap",
          "label": "allocate",
          "note": "Memory for ALL fields (Parent's and Child's) is allocated and set to defaults: 0, false, null."
        },
        {
          "from": "heap",
          "to": "pinit",
          "label": "super() first",
          "note": "Child() implicitly calls super() as its first statement, so the parent part is initialised first: field initialisers and instance blocks…",
          "code": "Child() { super(); /* implicit */ … }"
        },
        {
          "from": "pinit",
          "to": "pctor",
          "label": "Parent() body",
          "note": "…then the Parent constructor body.",
          "vars": {
            "Printed": "3, 4 (Parent)"
          }
        },
        {
          "from": "pctor",
          "to": "cinit",
          "label": "back to Child",
          "note": "Now Child's field initialisers and instance blocks run."
        },
        {
          "from": "cinit",
          "to": "cctor",
          "label": "Child() body",
          "note": "Finally the Child constructor body.",
          "vars": {
            "Printed": "5, 6 (Child)"
          }
        },
        {
          "from": "cctor",
          "to": "obj",
          "label": "fully built",
          "kind": "ok",
          "note": "The object is complete and its reference is returned to the caller."
        },
        {
          "from": "obj",
          "to": "code",
          "label": "reference",
          "kind": "ok",
          "note": "Output order: 1 Parent static, 2 Child static, 3 Parent block, 4 Parent(), 5 Child block, 6 Child()."
        }
      ]
    },
    {
      "name": "Constructor chaining",
      "steps": [
        {
          "from": "code",
          "to": "cctor",
          "label": "new Employee()",
          "note": "Calling the no-arg constructor…",
          "code": "public Employee() { this(\"Unknown\", \"General\"); }"
        },
        {
          "from": "cctor",
          "to": "cinit",
          "label": "this(name, dept)",
          "note": "…which delegates to the 2-arg constructor with this(...).",
          "code": "public Employee(String n, String d) { this(n, d, 30_000); }"
        },
        {
          "from": "cinit",
          "to": "pctor",
          "label": "this(name, dept, salary)",
          "note": "…which delegates to the full constructor where validation and assignment live in ONE place."
        },
        {
          "at": "pctor",
          "label": "validate + assign",
          "note": "If salary < 0 it throws, so an invalid Employee can never exist.",
          "vars": {
            "Salary_check": "ok"
          }
        },
        {
          "from": "pctor",
          "to": "obj",
          "label": "done",
          "kind": "ok",
          "note": "Chaining avoids duplicated initialisation code."
        }
      ]
    }
  ]
};
