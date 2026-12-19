FLOWS["terraform/variables-outputs"] = {
  "title": "count vs for_each: removing one item",
  "nodes": [
    {
      "id": "input",
      "label": "subnets",
      "sub": "[a, b, c] → remove b",
      "icon": "🔤",
      "w": 170,
      "x": 110,
      "y": 250
    },
    {
      "id": "c0",
      "label": "count[0]",
      "sub": "a",
      "icon": "🟦",
      "x": 420,
      "y": 90,
      "w": 120
    },
    {
      "id": "c1",
      "label": "count[1]",
      "sub": "b → c",
      "icon": "🟦",
      "x": 420,
      "y": 200,
      "w": 120
    },
    {
      "id": "c2",
      "label": "count[2]",
      "sub": "c",
      "icon": "🟦",
      "x": 420,
      "y": 310,
      "w": 120
    },
    {
      "id": "fa",
      "label": "each[\"a\"]",
      "icon": "🟩",
      "x": 750,
      "y": 90,
      "w": 120
    },
    {
      "id": "fb",
      "label": "each[\"b\"]",
      "icon": "🟩",
      "x": 750,
      "y": 200,
      "w": 120
    },
    {
      "id": "fc",
      "label": "each[\"c\"]",
      "icon": "🟩",
      "x": 750,
      "y": 310,
      "w": 120
    },
    {
      "id": "out",
      "label": "output subnet_ids",
      "sub": "{a=…, c=…}",
      "icon": "📤",
      "w": 180,
      "x": 600,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "With count",
      "steps": [
        {
          "from": "input",
          "to": "c0",
          "label": "index 0 = a",
          "kind": "ok",
          "note": "Unchanged.",
          "code": "count = length(var.subnets)"
        },
        {
          "from": "input",
          "to": "c1",
          "label": "index 1 now = c",
          "kind": "err",
          "note": "Index 1 was b, now it's c → replace."
        },
        {
          "at": "c2",
          "label": "index 2 gone → destroy",
          "kind": "err",
          "note": "Removing one middle item recreates two resources!",
          "vars": {
            "Recreated": "2 subnets (bad)"
          }
        }
      ]
    },
    {
      "name": "With for_each",
      "steps": [
        {
          "from": "input",
          "to": "fa",
          "label": "key a unchanged",
          "kind": "ok",
          "note": "Instances are keyed by name.",
          "code": "for_each = toset(var.subnets)"
        },
        {
          "from": "input",
          "to": "fb",
          "label": "key b removed → destroy",
          "kind": "warn",
          "note": "Only the removed item is destroyed.",
          "vars": {
            "Recreated": "0, destroyed only b"
          }
        },
        {
          "from": "input",
          "to": "fc",
          "label": "key c unchanged",
          "kind": "ok",
          "note": "Nothing else moves."
        },
        {
          "from": "fc",
          "to": "out",
          "label": "for k, s in … : k => s.id",
          "kind": "ok",
          "note": "Outputs expose IDs for other modules."
        }
      ]
    }
  ]
};
