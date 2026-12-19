FLOWS["sdlc/phases"] = {
  "title": "A feature travelling through the SDLC, and a bug found late",
  "nodes": [
    {
      "id": "plan",
      "label": "Planning",
      "sub": "business case",
      "icon": "🗺️",
      "x": 110,
      "y": 90
    },
    {
      "id": "req",
      "label": "Requirements",
      "sub": "stories + NFRs",
      "icon": "📝",
      "w": 160,
      "x": 360,
      "y": 90
    },
    {
      "id": "design",
      "label": "Design",
      "sub": "HLD · LLD · ADR",
      "icon": "📐",
      "x": 620,
      "y": 90
    },
    {
      "id": "build",
      "label": "Implementation",
      "sub": "code + unit tests",
      "icon": "💻",
      "w": 170,
      "x": 880,
      "y": 250
    },
    {
      "id": "test",
      "label": "Testing",
      "sub": "integration · UAT",
      "icon": "🧪",
      "x": 620,
      "y": 420
    },
    {
      "id": "deploy",
      "label": "Deployment",
      "sub": "CI/CD, flags",
      "icon": "🚀",
      "x": 360,
      "y": 420
    },
    {
      "id": "ops",
      "label": "Maintenance",
      "sub": "monitor · fix",
      "icon": "🛠️",
      "x": 110,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Feature",
      "steps": [
        {
          "from": "plan",
          "to": "req",
          "label": "UPI payments approved",
          "note": "The business case and scope are agreed.",
          "vars": {
            "Feature": "UPI payments"
          }
        },
        {
          "from": "req",
          "to": "design",
          "label": "stories + p99 < 300 ms",
          "note": "Functional and non-functional requirements.",
          "vars": {
            "NFR": "p99 under 300 ms"
          }
        },
        {
          "from": "design",
          "to": "build",
          "label": "PaymentMethod strategy, webhook",
          "note": "Architecture and class design decided."
        },
        {
          "from": "build",
          "to": "test",
          "label": "PR merged with tests",
          "note": "Code review and unit tests.",
          "vars": {
            "PR": "merged with tests"
          }
        },
        {
          "from": "test",
          "to": "deploy",
          "label": "UAT signed off",
          "kind": "ok",
          "note": "Integration and acceptance testing.",
          "vars": {
            "UAT": "signed off"
          }
        },
        {
          "from": "deploy",
          "to": "ops",
          "label": "flag on 5% → 100%",
          "kind": "ok",
          "note": "Released gradually and monitored.",
          "vars": {
            "Rollout": "5% to 100%"
          }
        },
        {
          "from": "ops",
          "to": "plan",
          "label": "feedback → next iteration",
          "note": "Operations data feeds the next cycle."
        }
      ]
    },
    {
      "name": "Late defect",
      "steps": [
        {
          "at": "ops",
          "label": "refunds fail in production",
          "kind": "err",
          "note": "A missed requirement: partial refunds.",
          "vars": {
            "Bug": "partial refunds fail"
          }
        },
        {
          "from": "ops",
          "to": "req",
          "label": "back to requirements",
          "kind": "warn",
          "note": "Fixing it now means redoing requirements, design, code, tests and a release, plus customer impact.",
          "vars": {
            "Cost": "redo 4 phases"
          }
        },
        {
          "at": "req",
          "label": "shift left: AC + reviews",
          "kind": "ok",
          "note": "Clear acceptance criteria and early reviews catch this when it's cheapest."
        }
      ]
    }
  ]
};
