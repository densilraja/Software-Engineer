FLOWS["interview-prep"] = {
  "title": "One candidate's interview loop for a backend role",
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
          "note": "Crisp 60-second intro sets the tone.",
          "vars": {
            "Round": "1 recruiter (30 min)"
          }
        },
        {
          "from": "co",
          "to": "ld",
          "label": "clean code",
          "note": "Clarify edge cases, test your code, state Big-O.",
          "vars": {
            "Round": "2 coding",
            "Solved": "2 of 2"
          }
        },
        {
          "from": "ld",
          "to": "hd",
          "label": "extensible OOP",
          "note": "Clean interfaces, SOLID and design patterns.",
          "vars": {
            "Round": "3 LLD: parking lot"
          }
        },
        {
          "from": "hd",
          "to": "bh",
          "label": "solid trade-offs",
          "note": "Requirements → simple design → scale bottlenecks.",
          "vars": {
            "Round": "4 HLD: food delivery app"
          }
        },
        {
          "from": "bh",
          "to": "of",
          "label": "strong signal",
          "kind": "ok",
          "note": "Quantified STAR impact closes the loop.",
          "vars": {
            "Round": "5 behavioral",
            "Result": "offer"
          }
        }
      ]
    }
  ]
};
