FLOWS["sdlc/requirements-estimation"] = {
  "title": "From a vague idea to an estimated, testable story",
  "nodes": [
    {
      "id": "idea",
      "label": "Stakeholder idea",
      "sub": "\"faster checkout\"",
      "icon": "💡",
      "w": 180,
      "x": 120,
      "y": 100
    },
    {
      "id": "epic",
      "label": "Epic",
      "sub": "Saved payment methods",
      "icon": "🗂️",
      "w": 200,
      "x": 400,
      "y": 100
    },
    {
      "id": "story",
      "label": "User story",
      "sub": "save UPI ID",
      "icon": "📝",
      "w": 160,
      "x": 700,
      "y": 100
    },
    {
      "id": "ac",
      "label": "Acceptance criteria",
      "sub": "Given/When/Then",
      "icon": "✅",
      "w": 190,
      "x": 880,
      "y": 280
    },
    {
      "id": "poker",
      "label": "Planning poker",
      "sub": "3, 5, 13?",
      "icon": "🃏",
      "w": 170,
      "x": 600,
      "y": 420
    },
    {
      "id": "spike",
      "label": "Spike",
      "sub": "1-day research",
      "icon": "🔬",
      "w": 150,
      "x": 330,
      "y": 420
    },
    {
      "id": "ready",
      "label": "Ready for sprint",
      "sub": "5 points",
      "icon": "🏁",
      "w": 170,
      "x": 120,
      "y": 330
    }
  ],
  "scenarios": [
    {
      "name": "Refine",
      "steps": [
        {
          "from": "idea",
          "to": "epic",
          "label": "shape the problem",
          "note": "Ask who, why and how success is measured.",
          "vars": {
            "Idea": "let customers tip riders"
          }
        },
        {
          "from": "epic",
          "to": "story",
          "label": "split (INVEST)",
          "note": "Slice into small, valuable, testable stories.",
          "vars": {
            "Stories": "4"
          }
        },
        {
          "from": "story",
          "to": "ac",
          "label": "add acceptance criteria",
          "kind": "ok",
          "note": "Concrete, testable examples remove ambiguity.",
          "vars": {
            "AC": "tip ₹10, ₹20, ₹50 or custom"
          }
        },
        {
          "from": "ac",
          "to": "poker",
          "label": "estimate together",
          "note": "Everyone reveals a card at once."
        },
        {
          "at": "poker",
          "label": "votes: 3, 5, 13",
          "kind": "warn",
          "note": "Big spread: someone sees risk others don't (the payment provider's tokenisation API).",
          "vars": {
            "Votes": "3, 5, 13"
          }
        },
        {
          "from": "poker",
          "to": "spike",
          "label": "unknown → spike",
          "note": "Timebox research instead of guessing.",
          "vars": {
            "Spike": "1 day on payment API"
          }
        },
        {
          "from": "spike",
          "to": "poker",
          "label": "API understood",
          "note": "Re-vote with new knowledge: 5, 5, 5.",
          "vars": {
            "Votes": "5, 5, 5"
          }
        },
        {
          "from": "poker",
          "to": "ready",
          "label": "5 points",
          "kind": "ok",
          "note": "The story is ready to be pulled into a sprint.",
          "vars": {
            "Estimate": "5 points"
          }
        }
      ]
    }
  ]
};
