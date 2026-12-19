FLOWS["lld/lsp"] = {
  "title": "resize(Rectangle) works for Rectangle but breaks for Square",
  "nodes": [
    {
      "id": "client",
      "label": "resize(Rectangle r)",
      "sub": "expects area 20",
      "icon": "📐",
      "w": 200,
      "x": 140,
      "y": 250
    },
    {
      "id": "rect",
      "label": "Rectangle",
      "sub": "w, h independent",
      "icon": "▭",
      "x": 500,
      "y": 100
    },
    {
      "id": "square",
      "label": "Square extends Rectangle",
      "sub": "setWidth sets both",
      "icon": "◻️",
      "w": 230,
      "x": 500,
      "y": 400
    },
    {
      "id": "assert",
      "label": "assert area == 20",
      "sub": "contract check",
      "icon": "✅",
      "w": 180,
      "x": 850,
      "y": 250
    },
    {
      "id": "shape",
      "label": "Shape interface",
      "sub": "area() only",
      "icon": "🔷",
      "w": 170,
      "x": 850,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Rectangle",
      "steps": [
        {
          "from": "client",
          "to": "rect",
          "label": "setWidth(5); setHeight(4)",
          "note": "The client relies on width and height being independent."
        },
        {
          "from": "rect",
          "to": "assert",
          "label": "area = 20",
          "kind": "ok",
          "note": "The contract holds.",
          "vars": {
            "Area": "20 (ok)"
          }
        }
      ]
    },
    {
      "name": "Square substituted",
      "steps": [
        {
          "from": "client",
          "to": "square",
          "label": "setWidth(5)",
          "note": "Square sets w = h = 5.",
          "vars": {
            "w": "5",
            "h": "5"
          }
        },
        {
          "from": "client",
          "to": "square",
          "label": "setHeight(4)",
          "kind": "warn",
          "note": "Square sets w = h = 4, silently changing width too.",
          "vars": {
            "w": "4",
            "h": "4"
          }
        },
        {
          "from": "square",
          "to": "assert",
          "label": "area = 16",
          "kind": "err",
          "note": "The subtype broke the base type's postcondition: LSP violated.",
          "vars": {
            "Area": "16 (broken)"
          }
        },
        {
          "from": "square",
          "to": "shape",
          "label": "fix: both implement Shape",
          "kind": "ok",
          "note": "Immutable Rectangle and Square records share only area(), so no false promise is made.",
          "vars": {
            "Fix": "shared Shape interface"
          }
        }
      ]
    }
  ]
};
