FLOWS["git/conflicts"] = {
  "title": "Two branches change the festival discount on the same line",
  "nodes": [
    {
      "id": "base",
      "label": "Base",
      "sub": "discount 0.95",
      "icon": "⚪",
      "x": 110,
      "y": 250
    },
    {
      "id": "ours",
      "label": "main (ours)",
      "sub": "0.90",
      "icon": "🔵",
      "w": 160,
      "x": 360,
      "y": 100
    },
    {
      "id": "theirs",
      "label": "feature (theirs)",
      "sub": "0.85",
      "icon": "🟢",
      "w": 170,
      "x": 360,
      "y": 400
    },
    {
      "id": "merge",
      "label": "git merge",
      "sub": "3-way compare",
      "icon": "🔀",
      "x": 620,
      "y": 250
    },
    {
      "id": "file",
      "label": "PriceService.java",
      "sub": "<<<<<<< ======= >>>>>>>",
      "icon": "📄",
      "w": 220,
      "x": 880,
      "y": 100
    },
    {
      "id": "result",
      "label": "Merge commit",
      "sub": "tests green",
      "icon": "✅",
      "w": 160,
      "x": 880,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Conflict",
      "steps": [
        {
          "from": "ours",
          "to": "base",
          "label": "changed line 42",
          "note": "Main changed the discount to 10%.",
          "vars": {
            "main": "10%"
          }
        },
        {
          "from": "theirs",
          "to": "base",
          "label": "changed line 42",
          "note": "Feature changed the same line to 15%.",
          "vars": {
            "feature": "15%"
          }
        },
        {
          "from": "merge",
          "to": "base",
          "label": "compare both to base",
          "note": "Git compares each side with the common ancestor."
        },
        {
          "from": "merge",
          "to": "file",
          "label": "CONFLICT: markers written",
          "kind": "err",
          "note": "Both sides changed the same lines: Git refuses to guess.",
          "vars": {
            "Status": "CONFLICT"
          }
        },
        {
          "at": "file",
          "label": "edit: agree on 0.85 for festival",
          "kind": "warn",
          "note": "Talk to the other author if the right answer isn't obvious."
        },
        {
          "from": "file",
          "to": "result",
          "label": "git add + git commit",
          "kind": "ok",
          "note": "Run tests before pushing: semantic conflicts hide where Git saw none.",
          "vars": {
            "Status": "resolved (0.85)"
          }
        }
      ]
    }
  ]
};
