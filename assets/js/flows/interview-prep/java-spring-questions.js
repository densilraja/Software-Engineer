FLOWS["interview-prep/java-spring-questions"] = {
  "title": "Answering one question in 45 seconds",
  "nodes": [
    {
      "id": "q",
      "label": "Question",
      "sub": "N+1 problem?",
      "icon": "❓",
      "x": 120,
      "y": 260
    },
    {
      "id": "def",
      "label": "Definition",
      "sub": "one line",
      "icon": "📌",
      "x": 340,
      "y": 120
    },
    {
      "id": "how",
      "label": "How it works",
      "sub": "2 or 3 points",
      "icon": "⚙️",
      "x": 570,
      "y": 120
    },
    {
      "id": "trade",
      "label": "Trade-off",
      "sub": "pitfall",
      "icon": "⚖️",
      "x": 570,
      "y": 400
    },
    {
      "id": "ex",
      "label": "Your example",
      "sub": "with a number",
      "icon": "🧾",
      "x": 800,
      "y": 260
    },
    {
      "id": "fu",
      "label": "Follow-up",
      "sub": "interviewer digs",
      "icon": "🎯",
      "x": 800,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Answer",
      "steps": [
        {
          "from": "q",
          "to": "def",
          "label": "1 parent query + N child queries",
          "note": "Say it in one sentence.",
          "vars": {
            "Time": "8 s"
          }
        },
        {
          "from": "def",
          "to": "how",
          "label": "lazy relation per row",
          "note": "100 orders become 101 queries.",
          "vars": {
            "Time": "20 s"
          }
        },
        {
          "from": "how",
          "to": "trade",
          "label": "fine on a laptop, slow in prod",
          "note": "Shows you know when it matters.",
          "vars": {
            "Time": "30 s"
          }
        },
        {
          "from": "trade",
          "to": "ex",
          "label": "JOIN FETCH in my order history",
          "note": "Concrete, from your own project.",
          "kind": "ok",
          "vars": {
            "Time": "45 s",
            "Queries": "101 to 1"
          }
        },
        {
          "from": "ex",
          "to": "fu",
          "label": "\"how did you detect it?\"",
          "note": "Stop talking and let them ask; this is where they score you.",
          "code": "Definition -> How it works -> Trade-off -> \"In my project...\" -> stop",
          "lang": "text"
        }
      ]
    }
  ]
};
