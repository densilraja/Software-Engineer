FLOWS["python/basics"] = {
  "title": "Decide the status",
  "nodes": [
    {
      "id": "in",
      "label": "load = 0.75",
      "sub": "input",
      "icon": "🔢",
      "x": 140,
      "y": 260
    },
    {
      "id": "c1",
      "label": "load > 0.9?",
      "sub": "if",
      "icon": "❓",
      "x": 380,
      "y": 120
    },
    {
      "id": "c2",
      "label": "load > 0.7?",
      "sub": "elif",
      "icon": "❓",
      "x": 380,
      "y": 400
    },
    {
      "id": "warn",
      "label": "warning",
      "sub": "status",
      "icon": "⚠️",
      "x": 660,
      "y": 400
    },
    {
      "id": "ok",
      "label": "ok",
      "sub": "status",
      "icon": "✅",
      "x": 660,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Branching",
      "steps": [
        {
          "from": "in",
          "to": "c1",
          "label": "check first",
          "note": "0.75 is not above 0.9.",
          "vars": {
            "load": "0.75"
          }
        },
        {
          "from": "c1",
          "to": "c2",
          "label": "next",
          "note": "The elif branch is tested.",
          "vars": {
            "load_over_0.9": "false"
          }
        },
        {
          "from": "c2",
          "to": "warn",
          "label": "true",
          "note": "0.75 is above 0.7, so status is warning.",
          "kind": "warn",
          "code": "if load > 0.9:\n    status = \"critical\"\nelif load > 0.7:\n    status = \"warning\"\nelse:\n    status = \"ok\"",
          "lang": "python",
          "vars": {
            "status": "warning"
          }
        }
      ]
    }
  ]
};
