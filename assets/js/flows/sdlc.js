FLOWS["sdlc"] = {
  "title": "Building \"schedule an order for later\" in the food app: Waterfall vs Scrum",
  "nodes": [
    {
      "id": "req",
      "label": "Requirements",
      "sub": "SRS · user stories",
      "icon": "📋",
      "x": 120,
      "y": 90,
      "w": 160
    },
    {
      "id": "design",
      "label": "Design",
      "sub": "HLD · LLD",
      "icon": "📐",
      "x": 360,
      "y": 90
    },
    {
      "id": "dev",
      "label": "Development",
      "sub": "code · review",
      "icon": "👩‍💻",
      "x": 600,
      "y": 90
    },
    {
      "id": "test",
      "label": "Testing",
      "sub": "unit · QA · UAT",
      "icon": "🧪",
      "x": 850,
      "y": 90
    },
    {
      "id": "deploy",
      "label": "Deployment",
      "sub": "release",
      "icon": "🚀",
      "x": 850,
      "y": 260
    },
    {
      "id": "maint",
      "label": "Maintenance",
      "sub": "bugs · features",
      "icon": "🛠️",
      "x": 600,
      "y": 260
    },
    {
      "id": "backlog",
      "label": "Product backlog",
      "sub": "Product Owner",
      "icon": "🗂️",
      "x": 120,
      "y": 430,
      "w": 165
    },
    {
      "id": "planning",
      "label": "Sprint planning",
      "sub": "sprint backlog",
      "icon": "🗓️",
      "x": 360,
      "y": 430,
      "w": 160
    },
    {
      "id": "sprint",
      "label": "Sprint (2 wks)",
      "sub": "daily stand-up",
      "icon": "🏃",
      "x": 600,
      "y": 430
    },
    {
      "id": "review",
      "label": "Review + Retro",
      "sub": "demo · improve",
      "icon": "🔍",
      "x": 850,
      "y": 430,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Classic SDLC (Waterfall)",
      "steps": [
        {
          "at": "req",
          "label": "gather & analyse",
          "note": "Talk to stakeholders, write the SRS, check feasibility.",
          "vars": {
            "Feature": "schedule orders for later"
          }
        },
        {
          "from": "req",
          "to": "design",
          "label": "signed-off SRS",
          "note": "In Waterfall each phase finishes before the next starts, with a sign-off gate.",
          "vars": {
            "Phase": "Design (week 3)"
          }
        },
        {
          "from": "design",
          "to": "dev",
          "label": "architecture + LLD",
          "note": "Architecture, data model, APIs and class design.",
          "vars": {
            "Phase": "Development (week 6)"
          }
        },
        {
          "from": "dev",
          "to": "test",
          "label": "build",
          "note": "Code is written, reviewed and handed to QA."
        },
        {
          "from": "test",
          "to": "dev",
          "label": "defects",
          "kind": "err",
          "note": "Bugs go back to development.",
          "vars": {
            "Bugs": "14 found in QA"
          }
        },
        {
          "from": "dev",
          "to": "test",
          "label": "fixed build",
          "note": "Retest and regression test.",
          "vars": {
            "Bugs": "0 open"
          }
        },
        {
          "from": "test",
          "to": "deploy",
          "label": "UAT passed",
          "kind": "ok",
          "note": "The customer accepts and the release is deployed.",
          "vars": {
            "Release": "week 16"
          }
        },
        {
          "from": "deploy",
          "to": "maint",
          "label": "go-live",
          "note": "Maintenance (corrective, adaptive, perfective) is usually the longest phase.",
          "vars": {
            "Phase": "Maintenance"
          }
        }
      ]
    },
    {
      "name": "Scrum sprint",
      "steps": [
        {
          "at": "backlog",
          "label": "prioritise stories",
          "note": "The Product Owner orders the backlog by value.",
          "vars": {
            "Top_story": "pick a delivery slot"
          }
        },
        {
          "from": "backlog",
          "to": "planning",
          "label": "top stories",
          "note": "Sprint planning: the team picks what it can finish, based on velocity, and sets a Sprint Goal.",
          "vars": {
            "Sprint": "12 (2 weeks), 33 points"
          }
        },
        {
          "from": "planning",
          "to": "sprint",
          "label": "sprint backlog",
          "note": "The team self-organises."
        },
        {
          "at": "sprint",
          "label": "daily stand-up",
          "note": "15 minutes: progress toward the goal and blockers.",
          "vars": {
            "Day": "6",
            "Blockers": "1"
          }
        },
        {
          "from": "sprint",
          "to": "review",
          "label": "potentially shippable increment",
          "note": "Sprint review demos working software to stakeholders and gathers feedback.",
          "vars": {
            "Demo": "slot picker working"
          }
        },
        {
          "at": "review",
          "label": "retrospective",
          "note": "What went well, what to improve, and one concrete action for next sprint.",
          "vars": {
            "Action": "smaller stories"
          }
        },
        {
          "from": "review",
          "to": "backlog",
          "label": "feedback → new stories",
          "kind": "ok",
          "note": "Feedback flows back every 2 weeks instead of at the end of the project.",
          "vars": {
            "Feedback": "every 2 weeks"
          }
        }
      ]
    }
  ]
};
