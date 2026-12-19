FLOWS["java/shallow-deep-copy"] = {
  "title": "Shallow vs deep copy: who shares the Address?",
  "nodes": [
    {
      "id": "e1ref",
      "label": "e1",
      "sub": "reference",
      "icon": "🔗",
      "x": 110,
      "y": 120,
      "w": 120
    },
    {
      "id": "e2ref",
      "label": "e2",
      "sub": "reference",
      "icon": "🔗",
      "x": 110,
      "y": 380,
      "w": 120
    },
    {
      "id": "emp1",
      "label": "Employee (original)",
      "sub": "name = Asha",
      "icon": "🧑",
      "w": 200,
      "x": 400,
      "y": 120
    },
    {
      "id": "emp2",
      "label": "Employee (copy)",
      "sub": "name = Ravi",
      "icon": "🧑",
      "w": 190,
      "x": 400,
      "y": 380
    },
    {
      "id": "addr1",
      "label": "Address",
      "sub": "city = Pune",
      "icon": "🏠",
      "w": 170,
      "x": 690,
      "y": 120
    },
    {
      "id": "addr2",
      "label": "Address (new)",
      "sub": "city = Pune → Delhi",
      "icon": "🏠",
      "w": 200,
      "x": 690,
      "y": 380
    },
    {
      "id": "skills",
      "label": "List skills",
      "sub": "[Java]",
      "icon": "📋",
      "w": 150,
      "x": 880,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Shallow copy (clone)",
      "steps": [
        {
          "from": "e1ref",
          "to": "emp1",
          "label": "e1",
          "note": "E1 refers to an Employee that references an Address and a skills list.",
          "code": "Employee e1 = new Employee(\"Asha\", new Address(\"Pune\"), skills);"
        },
        {
          "from": "emp1",
          "to": "emp2",
          "label": "super.clone()",
          "note": "Object.clone() creates a NEW Employee and copies each field value.",
          "code": "Employee e2 = e1.clone();  // shallow",
          "vars": {
            "Employees": "2"
          }
        },
        {
          "from": "emp2",
          "to": "addr1",
          "label": "same Address ref",
          "kind": "warn",
          "note": "The address field holds a reference, so the copy points to the SAME Address object."
        },
        {
          "from": "emp2",
          "to": "skills",
          "label": "same List ref",
          "kind": "warn",
          "note": "Same for the skills list: shared.",
          "vars": {
            "Shared": "Address, skills"
          }
        },
        {
          "from": "e2ref",
          "to": "emp2",
          "label": "e2.address.city = \"Delhi\"",
          "kind": "err",
          "note": "Changing the city through the copy…",
          "code": "e2.address.city = \"Delhi\";"
        },
        {
          "from": "emp2",
          "to": "addr1",
          "label": "city = Delhi",
          "kind": "err",
          "note": "…changes the one shared Address."
        },
        {
          "from": "addr1",
          "to": "emp1",
          "label": "e1 sees Delhi!",
          "kind": "err",
          "note": "The original now says Delhi too.",
          "vars": {
            "e1_city": "Delhi (surprise)"
          }
        },
        {
          "at": "emp2",
          "label": "e2.name = \"Ravi\"",
          "kind": "ok",
          "note": "Reassigning a field of the copy itself (name) does NOT affect the original.",
          "vars": {
            "e1_name": "unchanged"
          }
        }
      ]
    },
    {
      "name": "Deep copy",
      "steps": [
        {
          "from": "emp1",
          "to": "emp2",
          "label": "new Employee(e1)",
          "note": "A copy constructor builds a new Employee…",
          "code": "Employee(Employee o) {\n  name = o.name;\n  address = new Address(o.address.city);\n  skills = new ArrayList<>(o.skills);\n}"
        },
        {
          "from": "emp2",
          "to": "addr2",
          "label": "new Address(\"Pune\")",
          "kind": "ok",
          "note": "…AND a new Address with the same values, so nothing mutable is shared.",
          "vars": {
            "Addresses": "2"
          }
        },
        {
          "from": "e2ref",
          "to": "emp2",
          "label": "e2.address.city = \"Delhi\"",
          "note": "Now change the copy's city…"
        },
        {
          "at": "addr2",
          "label": "city = Delhi",
          "kind": "ok",
          "note": "…only the copy's own Address changes."
        },
        {
          "from": "addr1",
          "to": "emp1",
          "label": "still Pune",
          "kind": "ok",
          "note": "The original is untouched.",
          "vars": {
            "e1_city": "Pune"
          }
        }
      ]
    }
  ]
};
