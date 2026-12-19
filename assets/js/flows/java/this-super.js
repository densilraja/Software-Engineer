FLOWS["java/this-super"] = {
  "title": "this points to the current object, super to its parent part",
  "nodes": [
    {
      "id": "caller",
      "label": "Caller",
      "sub": "new Manager(\"Ravi\", 4)",
      "icon": "⌨️",
      "w": 190,
      "x": 130,
      "y": 130
    },
    {
      "id": "out",
      "label": "Result",
      "icon": "📤",
      "x": 130,
      "y": 400,
      "w": 130
    },
    {
      "id": "mgr",
      "label": "Manager part",
      "sub": "teamSize · bonus() override",
      "icon": "👔",
      "w": 230,
      "x": 530,
      "y": 130
    },
    {
      "id": "emp",
      "label": "Employee part",
      "sub": "name · bonus() = 1000",
      "icon": "🧑‍💼",
      "w": 210,
      "x": 530,
      "y": 380
    },
    {
      "id": "thisref",
      "label": "this",
      "sub": "same object",
      "icon": "👉",
      "w": 120,
      "x": 860,
      "y": 130
    },
    {
      "id": "superref",
      "label": "super",
      "sub": "parent view",
      "icon": "☝️",
      "w": 120,
      "x": 860,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Constructor: super(...)",
      "steps": [
        {
          "from": "caller",
          "to": "mgr",
          "label": "Manager(name, 4)",
          "note": "The Manager constructor starts…",
          "code": "Manager(String name, int teamSize) {\n    super(name);\n    this.teamSize = teamSize;\n}"
        },
        {
          "from": "mgr",
          "to": "emp",
          "label": "super(name)",
          "note": "…and its first statement initialises the Employee part of the SAME object."
        },
        {
          "at": "emp",
          "label": "this.name = \"Ravi\"",
          "note": "Inside Employee's constructor, this.name means the field, not the parameter.",
          "vars": {
            "name": "Ravi"
          }
        },
        {
          "from": "emp",
          "to": "mgr",
          "label": "back",
          "note": "Control returns to the Manager constructor."
        },
        {
          "from": "thisref",
          "to": "mgr",
          "label": "this.teamSize = 4",
          "kind": "ok",
          "note": "This refers to the current object.",
          "vars": {
            "teamSize": "4"
          }
        }
      ]
    },
    {
      "name": "Method: super.bonus()",
      "steps": [
        {
          "from": "caller",
          "to": "mgr",
          "label": "m.bonus()",
          "note": "Manager overrides bonus().",
          "code": "@Override double bonus() {\n    return super.bonus() + teamSize * 500;\n}"
        },
        {
          "from": "superref",
          "to": "emp",
          "label": "super.bonus()",
          "note": "Super.bonus() skips the override and runs the parent's version…"
        },
        {
          "from": "emp",
          "to": "mgr",
          "label": "1000",
          "note": "…which returns 1000.",
          "vars": {
            "Parent_bonus": "1000"
          }
        },
        {
          "at": "mgr",
          "label": "1000 + 4 × 500",
          "note": "The override extends the parent's result instead of duplicating its logic."
        },
        {
          "from": "mgr",
          "to": "out",
          "label": "3000.0",
          "kind": "ok",
          "note": "Final bonus.",
          "vars": {
            "Bonus": "3000.0"
          }
        },
        {
          "from": "thisref",
          "to": "out",
          "label": "return this",
          "note": "Fluent APIs return this so calls can be chained: product.withPrice(10).withName(\"Pen\")."
        }
      ]
    }
  ]
};
