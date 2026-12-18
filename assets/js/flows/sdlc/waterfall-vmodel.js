FLOWS["sdlc/waterfall-vmodel"] = {
  "title": "Waterfall flowing down, and the V-Model's paired test levels",
  "nodes": [
    {
      "id": "req",
      "label": "Requirements",
      "sub": "signed off",
      "icon": "📝",
      "w": 160,
      "x": 110,
      "y": 70
    },
    {
      "id": "sys",
      "label": "System design",
      "sub": "",
      "icon": "📐",
      "w": 160,
      "x": 230,
      "y": 190
    },
    {
      "id": "mod",
      "label": "Module design",
      "sub": "",
      "icon": "🧩",
      "w": 160,
      "x": 350,
      "y": 310
    },
    {
      "id": "code",
      "label": "Coding",
      "sub": "",
      "icon": "💻",
      "x": 500,
      "y": 450
    },
    {
      "id": "unit",
      "label": "Unit testing",
      "sub": "",
      "icon": "🔬",
      "w": 160,
      "x": 650,
      "y": 310
    },
    {
      "id": "systest",
      "label": "System testing",
      "sub": "",
      "icon": "🧪",
      "w": 160,
      "x": 770,
      "y": 190
    },
    {
      "id": "uat",
      "label": "Acceptance testing",
      "sub": "",
      "icon": "✅",
      "w": 180,
      "x": 880,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "Waterfall",
      "steps": [
        {
          "from": "req",
          "to": "sys",
          "label": "phase complete → next",
          "note": "Each phase is finished and approved before the next begins."
        },
        {
          "from": "sys",
          "to": "mod",
          "label": "design docs",
          "note": "Documentation is the hand-off."
        },
        {
          "from": "mod",
          "to": "code",
          "label": "build everything",
          "note": "Months may pass before anything runs."
        },
        {
          "from": "code",
          "to": "unit",
          "label": "test phase",
          "note": "Testing happens after coding."
        },
        {
          "from": "systest",
          "to": "uat",
          "label": "customer sees product",
          "kind": "warn",
          "note": "First real feedback arrives at the very end."
        },
        {
          "from": "uat",
          "to": "req",
          "label": "requirement misunderstood!",
          "kind": "err",
          "note": "Going back up the waterfall is slow and expensive."
        }
      ]
    },
    {
      "name": "V-Model pairs",
      "steps": [
        {
          "from": "req",
          "to": "uat",
          "label": "acceptance tests planned now",
          "kind": "ok",
          "note": "Each left-side phase defines the tests for its right-side partner."
        },
        {
          "from": "sys",
          "to": "systest",
          "label": "system test plan",
          "kind": "ok",
          "note": "Testing is designed early, even if executed later."
        },
        {
          "from": "mod",
          "to": "unit",
          "label": "unit test plan",
          "kind": "ok",
          "note": "Clear traceability from requirement to test."
        }
      ]
    }
  ]
};
