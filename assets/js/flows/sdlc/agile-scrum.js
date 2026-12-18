FLOWS["sdlc/agile-scrum"] = {
  "title": "One two-week sprint in Scrum",
  "nodes": [
    {
      "id": "po",
      "label": "Product Owner",
      "sub": "orders backlog",
      "icon": "🧑‍💼",
      "w": 170,
      "x": 110,
      "y": 90
    },
    {
      "id": "pb",
      "label": "Product backlog",
      "sub": "ranked stories",
      "icon": "📚",
      "w": 170,
      "x": 110,
      "y": 300
    },
    {
      "id": "plan",
      "label": "Sprint planning",
      "sub": "goal + items",
      "icon": "🗓️",
      "w": 170,
      "x": 380,
      "y": 300
    },
    {
      "id": "sb",
      "label": "Sprint backlog",
      "sub": "this sprint",
      "icon": "📋",
      "w": 160,
      "x": 380,
      "y": 460
    },
    {
      "id": "daily",
      "label": "Daily scrum",
      "sub": "15 min × 10",
      "icon": "☕",
      "w": 160,
      "x": 640,
      "y": 460
    },
    {
      "id": "inc",
      "label": "Increment",
      "sub": "meets DoD",
      "icon": "📦",
      "x": 880,
      "y": 300
    },
    {
      "id": "review",
      "label": "Sprint review",
      "sub": "demo",
      "icon": "🎬",
      "x": 640,
      "y": 90
    },
    {
      "id": "retro",
      "label": "Retrospective",
      "sub": "improve process",
      "icon": "🔄",
      "w": 160,
      "x": 880,
      "y": 90
    }
  ],
  "scenarios": [
    {
      "name": "Sprint",
      "steps": [
        {
          "from": "po",
          "to": "pb",
          "label": "order by value",
          "note": "The Product Owner keeps the backlog prioritised and refined."
        },
        {
          "from": "pb",
          "to": "plan",
          "label": "top items",
          "note": "The team pulls what it can finish, guided by past velocity."
        },
        {
          "from": "plan",
          "to": "sb",
          "label": "Sprint goal: UPI checkout",
          "note": "A clear goal plus the selected items."
        },
        {
          "from": "sb",
          "to": "daily",
          "label": "work + daily sync",
          "note": "The team inspects progress toward the goal each day and adapts."
        },
        {
          "from": "daily",
          "to": "inc",
          "label": "done items",
          "kind": "ok",
          "note": "Only items meeting the Definition of Done count."
        },
        {
          "from": "inc",
          "to": "review",
          "label": "demo to stakeholders",
          "note": "Feedback updates the product backlog."
        },
        {
          "from": "review",
          "to": "retro",
          "label": "how did we work?",
          "note": "The team picks one or two improvements."
        },
        {
          "from": "retro",
          "to": "plan",
          "label": "next sprint",
          "kind": "ok",
          "note": "A steady rhythm of inspect and adapt."
        }
      ]
    }
  ]
};
