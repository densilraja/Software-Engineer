FLOWS["interview-prep/revision-checklist"] = {
  "title": "Tracking revision progress",
  "nodes": [
    {
      "id": "st",
      "label": "Study",
      "sub": "lesson + Q&A",
      "icon": "📚",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "ck",
      "label": "Tick Revised",
      "sub": "checklist UI",
      "icon": "☑️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "ls",
      "label": "localStorage",
      "sub": "se-revised",
      "icon": "💾",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Persist progress",
      "steps": [
        {
          "from": "st",
          "to": "ck",
          "label": "finish topic",
          "note": "Complete a topic's notes and interview questions.",
          "vars": {
            "Revised": "12 of 66 topics"
          }
        },
        {
          "from": "ck",
          "to": "ls",
          "label": "auto-saved",
          "kind": "ok",
          "note": "Your browser remembers your revision status across reloads: no login required.",
          "vars": {
            "Saved": "in this browser"
          }
        }
      ]
    }
  ]
};
