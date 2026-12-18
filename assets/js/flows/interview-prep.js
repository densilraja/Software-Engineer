FLOWS["interview-prep"] = {
  "title": "Typical software engineer interview loop",
  "nodes": [
    {
      "id": "sc",
      "label": "1. Recruiter",
      "sub": "60s intro",
      "icon": "📞",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "co",
      "label": "2. Coding",
      "sub": "DSA + Java",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "ld",
      "label": "3. LLD",
      "sub": "SOLID + OOP",
      "icon": "🧩",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "hd",
      "label": "4. HLD",
      "sub": "scale + trade-offs",
      "icon": "🏗️",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 355
    },
    {
      "id": "bh",
      "label": "5. Behavioral",
      "sub": "STAR stories",
      "icon": "🗣️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    },
    {
      "id": "of",
      "label": "Offer!",
      "sub": "negotiate",
      "icon": "🎉",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Full loop",
      "steps": [
        {
          "from": "sc",
          "to": "co",
          "label": "pitch lands",
          "note": "Crisp 60-second intro sets the tone."
        },
        {
          "from": "co",
          "to": "ld",
          "label": "clean code",
          "note": "Clarify edge cases, test your code, state Big-O."
        },
        {
          "from": "ld",
          "to": "hd",
          "label": "extensible OOP",
          "note": "Clean interfaces, SOLID and design patterns."
        },
        {
          "from": "hd",
          "to": "bh",
          "label": "solid trade-offs",
          "note": "Requirements → simple design → scale bottlenecks."
        },
        {
          "from": "bh",
          "to": "of",
          "label": "strong signal",
          "kind": "ok",
          "note": "Quantified STAR impact closes the loop."
        }
      ]
    }
  ]
};
