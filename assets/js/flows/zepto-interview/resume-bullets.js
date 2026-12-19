FLOWS["zepto-interview/resume-bullets"] = {
  "title": "From a bullet to a deep dive",
  "nodes": [
    {
      "id": "cv",
      "label": "Resume line",
      "sub": "12 buyers, 5 units",
      "icon": "📄",
      "x": 120,
      "y": 260
    },
    {
      "id": "q",
      "label": "Interviewer",
      "sub": "explain this",
      "icon": "🎤",
      "x": 380,
      "y": 260
    },
    {
      "id": "page",
      "label": "Revise page",
      "sub": "Stock Locking",
      "icon": "📘",
      "x": 640,
      "y": 120
    },
    {
      "id": "ans",
      "label": "Your answer",
      "sub": "P-A-D-R",
      "icon": "🗣️",
      "x": 640,
      "y": 400
    },
    {
      "id": "trust",
      "label": "Credibility",
      "sub": "✔",
      "icon": "🏆",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Defend a bullet",
      "steps": [
        {
          "from": "cv",
          "to": "q",
          "label": "they read it",
          "note": "Every number on the resume invites a question."
        },
        {
          "from": "q",
          "to": "ans",
          "label": "how did you test that?",
          "note": "CountDownLatch, 12 threads, real MySQL, asserts 5 orders."
        },
        {
          "from": "page",
          "to": "ans",
          "label": "prepared",
          "note": "You revised the page the night before."
        },
        {
          "from": "ans",
          "to": "trust",
          "label": "numbers match the code",
          "note": "Specific answers that match the bullet build trust.",
          "kind": "ok"
        }
      ]
    }
  ]
};
