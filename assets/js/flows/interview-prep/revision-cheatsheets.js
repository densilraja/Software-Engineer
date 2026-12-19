FLOWS["interview-prep/revision-cheatsheets"] = {
  "title": "2-day rapid revision loop",
  "nodes": [
    {
      "id": "cs",
      "label": "Cheatsheet",
      "sub": "28 topics",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "rc",
      "label": "Recall",
      "sub": "explain aloud",
      "icon": "🗣️",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "ls",
      "label": "Full Lesson",
      "sub": "if fuzzy",
      "icon": "📚",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "ck",
      "label": "Checklist",
      "sub": "mark revised",
      "icon": "✅",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Active recall",
      "steps": [
        {
          "from": "cs",
          "to": "rc",
          "label": "pick topic",
          "note": "Cover the screen and explain the concept out loud.",
          "vars": {
            "Topic": "Kafka"
          }
        },
        {
          "from": "rc",
          "to": "ls",
          "label": "gap found",
          "kind": "warn",
          "note": "Click the topic link to replay its interactive lesson.",
          "vars": {
            "Gap": "consumer rebalance"
          }
        },
        {
          "from": "rc",
          "to": "ck",
          "label": "confident!",
          "kind": "ok",
          "note": "Tick it off in your Revision Checklist.",
          "vars": {
            "Revised": "Kafka"
          }
        }
      ]
    }
  ]
};
