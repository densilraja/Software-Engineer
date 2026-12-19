FLOWS["sdlc/story-points-velocity"] = {
  "title": "Estimating with planning poker and planning with velocity",
  "nodes": [
    {
      "id": "po",
      "label": "Product Owner",
      "sub": "reads the story",
      "icon": "🧑‍💼",
      "x": 110,
      "y": 120,
      "w": 160
    },
    {
      "id": "story",
      "label": "Story",
      "sub": "Pay with UPI",
      "icon": "📝",
      "x": 380,
      "y": 120,
      "w": 150
    },
    {
      "id": "devs",
      "label": "Developers",
      "sub": "cards: 1 2 3 5 8 13",
      "icon": "🃏",
      "x": 680,
      "y": 120,
      "w": 190
    },
    {
      "id": "talk",
      "label": "Discussion",
      "sub": "highest + lowest explain",
      "icon": "💬",
      "x": 680,
      "y": 330,
      "w": 200
    },
    {
      "id": "est",
      "label": "Agreed estimate",
      "sub": "5 points",
      "icon": "✅",
      "x": 380,
      "y": 330,
      "w": 160
    },
    {
      "id": "vel",
      "label": "Velocity",
      "sub": "avg of last 3 sprints",
      "icon": "📈",
      "x": 110,
      "y": 400,
      "w": 170
    },
    {
      "id": "burn",
      "label": "Burndown chart",
      "sub": "points left per day",
      "icon": "📉",
      "x": 380,
      "y": 470,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Planning poker",
      "steps": [
        {
          "from": "po",
          "to": "story",
          "label": "explain",
          "note": "The PO reads the story and acceptance criteria. Developers ask questions."
        },
        {
          "from": "story",
          "to": "devs",
          "label": "everyone picks a card",
          "note": "Each developer privately picks a Fibonacci card for effort, complexity and risk together."
        },
        {
          "at": "devs",
          "label": "reveal: 3, 5, 5, 13",
          "kind": "warn",
          "note": "Cards are shown at the same time so nobody anchors on the senior's number.",
          "vars": {
            "Cards": "3, 5, 5, 13"
          }
        },
        {
          "from": "devs",
          "to": "talk",
          "label": "why 3? why 13?",
          "note": "The lowest and highest explain. Often the 13 knows about a risk others missed (UPI callbacks need a new webhook)."
        },
        {
          "from": "talk",
          "to": "est",
          "label": "re-vote → 5",
          "kind": "ok",
          "note": "After the discussion the team votes again and settles on 5.",
          "vars": {
            "Estimate": "5"
          }
        }
      ]
    },
    {
      "name": "Use velocity",
      "steps": [
        {
          "from": "est",
          "to": "vel",
          "label": "completed points",
          "note": "Only stories fully Done count. Last three sprints: 30, 36, 33.",
          "vars": {
            "Last_3": "30, 36, 33"
          }
        },
        {
          "at": "vel",
          "label": "≈ 33 per sprint",
          "kind": "ok",
          "note": "The average guides how much to pull into the next sprint, adjusted for holidays and leave.",
          "vars": {
            "Velocity": "33"
          }
        },
        {
          "from": "vel",
          "to": "burn",
          "label": "track daily",
          "note": "During the sprint the burndown shows remaining points against the ideal line."
        },
        {
          "at": "burn",
          "label": "flat for 3 days",
          "kind": "err",
          "note": "A flat line means work is stuck or stories are too big. Raise it at standup, don't wait for the review.",
          "vars": {
            "Burndown": "flat 3 days"
          }
        }
      ]
    }
  ]
};
