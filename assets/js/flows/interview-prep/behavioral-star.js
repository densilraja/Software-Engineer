FLOWS["interview-prep/behavioral-star"] = {
  "title": "STAR answer pacing (2–3 min)",
  "nodes": [
    {
      "id": "s",
      "label": "Situation",
      "sub": "~20s (10%)",
      "icon": "📍",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "t",
      "label": "Task",
      "sub": "~20s (10%)",
      "icon": "🎯",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "a",
      "label": "Action",
      "sub": "~90s (60%)",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "r",
      "label": "Result",
      "sub": "~30s (20%)",
      "icon": "📈",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Tell the story",
      "steps": [
        {
          "from": "s",
          "to": "t",
          "label": "brief context",
          "note": "Keep setup short, 2 sentences max.",
          "vars": {
            "Time": "20s"
          }
        },
        {
          "from": "t",
          "to": "a",
          "label": "your ownership",
          "note": "Spend most of your time here explaining the trade-offs YOU made.",
          "vars": {
            "Time": "1 min 30s"
          }
        },
        {
          "from": "a",
          "to": "r",
          "label": "metrics + lesson",
          "kind": "ok",
          "note": "Close with quantified impact and a takeaway.",
          "vars": {
            "Result": "checkout p99 1.2s to 300 ms"
          }
        }
      ]
    }
  ]
};
