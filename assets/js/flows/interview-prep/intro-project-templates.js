FLOWS["interview-prep/intro-project-templates"] = {
  "title": "Explaining the Zepto-style clone project in 3 minutes",
  "nodes": [
    {
      "id": "p",
      "label": "1. Problem",
      "sub": "why + scale",
      "icon": "❓",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "a",
      "label": "2. Architecture",
      "sub": "key boxes",
      "icon": "🏗️",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "c",
      "label": "3. Trade-off",
      "sub": "why X over Y",
      "icon": "⚖️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "i",
      "label": "4. Impact",
      "sub": "metrics + 10×",
      "icon": "📈",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "3-min walkthrough",
      "steps": [
        {
          "from": "p",
          "to": "a",
          "label": "30s",
          "note": "Frame the user problem and traffic numbers.",
          "vars": {
            "Time": "30s"
          }
        },
        {
          "from": "a",
          "to": "c",
          "label": "60s",
          "note": "Sketch the main request flow and storage.",
          "vars": {
            "Time": "1 min 30s"
          }
        },
        {
          "from": "c",
          "to": "i",
          "label": "90s",
          "kind": "ok",
          "note": "Highlight one tough trade-off and the measurable outcome.",
          "vars": {
            "Time": "3 min"
          }
        }
      ]
    }
  ]
};
