FLOWS["zepto-interview/interview-questions"] = {
  "title": "Answering a follow-up chain",
  "nodes": [
    {
      "id": "q1",
      "label": "How do you prevent overselling?",
      "sub": "concurrency",
      "icon": "❓",
      "x": 150,
      "y": 100,
      "w": 190
    },
    {
      "id": "a1",
      "label": "Row locks in id order",
      "sub": "FOR UPDATE",
      "icon": "🔒",
      "x": 450,
      "y": 100,
      "w": 170
    },
    {
      "id": "q2",
      "label": "Isn't that slow?",
      "sub": "push back",
      "icon": "🤔",
      "x": 150,
      "y": 260
    },
    {
      "id": "a2",
      "label": "ms only, no locks while paying",
      "sub": "measured",
      "icon": "⏱️",
      "x": 450,
      "y": 260,
      "w": 190
    },
    {
      "id": "q3",
      "label": "Flash sale with 50k users?",
      "sub": "scale",
      "icon": "📈",
      "x": 150,
      "y": 420,
      "w": 170
    },
    {
      "id": "a3",
      "label": "Redis gate + queue",
      "sub": "design",
      "icon": "⚡",
      "x": 450,
      "y": 420
    },
    {
      "id": "win",
      "label": "Calm, layered answers",
      "sub": "✔",
      "icon": "🏆",
      "x": 800,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "A follow-up chain",
      "steps": [
        {
          "from": "q1",
          "to": "a1",
          "label": "answer",
          "note": "Lock rows in product id order inside the checkout transaction, 5 second timeout."
        },
        {
          "from": "q2",
          "to": "a2",
          "label": "defend",
          "note": "Locks last only for the placement SQL; payment happens later with no locks."
        },
        {
          "from": "q3",
          "to": "a3",
          "label": "extend",
          "note": "Atomic Redis DECR as a gate, queue the rest, DB stays source of truth."
        },
        {
          "from": "a3",
          "to": "win",
          "label": "show depth",
          "note": "Each answer builds on the last without contradicting it.",
          "kind": "ok"
        }
      ]
    }
  ]
};
