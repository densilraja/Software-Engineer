FLOWS["sdlc/sprint-ceremonies"] = {
  "title": "One two-week sprint, ceremony by ceremony",
  "nodes": [
    {
      "id": "backlog",
      "label": "Product backlog",
      "sub": "ordered by PO",
      "icon": "📚",
      "x": 110,
      "y": 260,
      "w": 170
    },
    {
      "id": "plan",
      "label": "Sprint planning",
      "sub": "day 1, 2-4 h",
      "icon": "🗓️",
      "x": 350,
      "y": 90,
      "w": 170
    },
    {
      "id": "sprint",
      "label": "Sprint backlog",
      "sub": "goal + 34 points",
      "icon": "🎯",
      "x": 620,
      "y": 90,
      "w": 170
    },
    {
      "id": "standup",
      "label": "Daily standup",
      "sub": "15 min, every day",
      "icon": "🧍",
      "x": 870,
      "y": 260,
      "w": 170
    },
    {
      "id": "review",
      "label": "Sprint review",
      "sub": "demo, last day",
      "icon": "🎬",
      "x": 620,
      "y": 430,
      "w": 170
    },
    {
      "id": "retro",
      "label": "Retrospective",
      "sub": "improve the process",
      "icon": "🔄",
      "x": 350,
      "y": 430,
      "w": 170
    },
    {
      "id": "refine",
      "label": "Backlog refinement",
      "sub": "mid-sprint, 1 h",
      "icon": "✂️",
      "x": 110,
      "y": 450,
      "w": 180
    }
  ],
  "scenarios": [
    {
      "name": "Sprint cycle",
      "steps": [
        {
          "from": "backlog",
          "to": "plan",
          "label": "top stories",
          "note": "The Product Owner brings the highest-priority, already refined stories."
        },
        {
          "from": "plan",
          "to": "sprint",
          "label": "goal + commitment",
          "kind": "ok",
          "note": "The team agrees a sprint goal and pulls in about as many points as their recent velocity.",
          "vars": {
            "Goal": "rider tipping",
            "Points": "33"
          }
        },
        {
          "from": "sprint",
          "to": "standup",
          "label": "work starts",
          "note": "Every day the team meets for 15 minutes to plan the next 24 hours and raise blockers."
        },
        {
          "at": "standup",
          "label": "blocker: API keys missing",
          "kind": "warn",
          "note": "A blocker is raised. The Scrum Master takes it offline and chases it after the standup.",
          "vars": {
            "Blocker": "payment API keys"
          }
        },
        {
          "from": "refine",
          "to": "backlog",
          "label": "split + estimate next stories",
          "note": "Mid-sprint, the team refines upcoming stories so the next planning is quick.",
          "vars": {
            "Refined": "next 5 stories"
          }
        },
        {
          "from": "standup",
          "to": "review",
          "label": "sprint ends",
          "note": "On the last day the team demos working software to stakeholders and gets feedback.",
          "vars": {
            "Demo": "tip ₹20 after delivery"
          }
        },
        {
          "from": "review",
          "to": "backlog",
          "label": "feedback → new stories",
          "kind": "ok",
          "note": "Feedback becomes new or reprioritised backlog items."
        },
        {
          "from": "review",
          "to": "retro",
          "label": "how did we work?",
          "note": "The team looks at its own process: what went well, what didn't, one or two actions."
        },
        {
          "from": "retro",
          "to": "plan",
          "label": "action items",
          "kind": "ok",
          "note": "The actions go into the next sprint, and the cycle starts again.",
          "vars": {
            "Actions": "2"
          }
        }
      ]
    }
  ]
};
