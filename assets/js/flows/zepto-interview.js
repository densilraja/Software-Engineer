FLOWS["zepto-interview"] = {
  "title": "How a project discussion usually goes",
  "nodes": [
    {
      "id": "intv",
      "label": "Interviewer",
      "sub": "asks",
      "icon": "🎤",
      "x": 100,
      "y": 260
    },
    {
      "id": "pitch",
      "label": "2-min pitch",
      "sub": "what + why",
      "icon": "🗣️",
      "x": 340,
      "y": 100
    },
    {
      "id": "board",
      "label": "Diagram",
      "sub": "boxes + arrows",
      "icon": "🖊️",
      "x": 340,
      "y": 260
    },
    {
      "id": "deep",
      "label": "Deep dive",
      "sub": "one feature",
      "icon": "🔍",
      "x": 600,
      "y": 260
    },
    {
      "id": "trade",
      "label": "Trade-offs",
      "sub": "why not X",
      "icon": "⚖️",
      "x": 600,
      "y": 100
    },
    {
      "id": "scale",
      "label": "Scale / failure",
      "sub": "what breaks",
      "icon": "📈",
      "x": 600,
      "y": 420
    },
    {
      "id": "win",
      "label": "Strong signal",
      "sub": "ownership",
      "icon": "🏆",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "A typical 20 minute round",
      "steps": [
        {
          "from": "intv",
          "to": "pitch",
          "label": "tell me about your project",
          "note": "Give the 2 minute version: what it does, stack, the 3 hardest problems."
        },
        {
          "from": "pitch",
          "to": "board",
          "label": "can you draw it?",
          "note": "SPA, nginx, Spring Boot, MySQL, Redis, Razorpay. Keep it to 6 boxes."
        },
        {
          "from": "intv",
          "to": "deep",
          "label": "how do you handle concurrency?",
          "note": "They pick a topic. Answer with Problem, Approach, Detail, Result."
        },
        {
          "from": "deep",
          "to": "trade",
          "label": "why not optimistic locking?",
          "note": "Explain the alternative and why you did not choose it."
        },
        {
          "from": "intv",
          "to": "scale",
          "label": "what if traffic grows 10x?",
          "note": "Name the first bottleneck and the fix."
        },
        {
          "from": "scale",
          "to": "win",
          "label": "specific + honest",
          "note": "Numbers, reasons and known limits show you really built it.",
          "kind": "ok"
        }
      ]
    }
  ]
};
