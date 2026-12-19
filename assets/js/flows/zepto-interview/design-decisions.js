FLOWS["zepto-interview/design-decisions"] = {
  "title": "Picking a locking strategy",
  "nodes": [
    {
      "id": "q",
      "label": "Contention?",
      "sub": "how often",
      "icon": "❓",
      "x": 120,
      "y": 260
    },
    {
      "id": "low",
      "label": "Low",
      "sub": "product edits",
      "icon": "🟢",
      "x": 380,
      "y": 110
    },
    {
      "id": "high",
      "label": "High",
      "sub": "last units",
      "icon": "🔴",
      "x": 380,
      "y": 410
    },
    {
      "id": "opt",
      "label": "Optimistic",
      "sub": "@Version",
      "icon": "🏷️",
      "x": 650,
      "y": 110
    },
    {
      "id": "pes",
      "label": "Pessimistic",
      "sub": "FOR UPDATE",
      "icon": "🔒",
      "x": 650,
      "y": 410
    },
    {
      "id": "done",
      "label": "Correct + fast",
      "sub": "right tool",
      "icon": "✅",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Decide",
      "steps": [
        {
          "from": "q",
          "to": "low",
          "label": "rare conflicts",
          "note": "Two admins rarely edit the same product at the same moment."
        },
        {
          "from": "low",
          "to": "opt",
          "label": "version check",
          "note": "No waiting; the rare loser gets 409 and reloads.",
          "kind": "ok"
        },
        {
          "from": "q",
          "to": "high",
          "label": "constant conflicts",
          "note": "Many buyers hit the same inventory row during a rush."
        },
        {
          "from": "high",
          "to": "pes",
          "label": "queue briefly",
          "note": "Buyers wait milliseconds instead of failing and retrying.",
          "kind": "ok"
        },
        {
          "from": "pes",
          "to": "done",
          "label": "id order, 5 s timeout",
          "note": "No deadlocks, no stuck threads."
        }
      ]
    }
  ]
};
