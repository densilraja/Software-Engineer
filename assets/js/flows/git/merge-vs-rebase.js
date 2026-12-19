FLOWS["git/merge-vs-rebase"] = {
  "title": "Integrating feature into main by merge and by rebase",
  "nodes": [
    {
      "id": "c",
      "label": "C",
      "sub": "common base",
      "icon": "⚪",
      "x": 100,
      "y": 250
    },
    {
      "id": "f",
      "label": "F",
      "sub": "main",
      "icon": "🔵",
      "x": 320,
      "y": 100
    },
    {
      "id": "d",
      "label": "D",
      "sub": "feature",
      "icon": "🟢",
      "x": 320,
      "y": 400
    },
    {
      "id": "e",
      "label": "E",
      "sub": "feature",
      "icon": "🟢",
      "x": 520,
      "y": 400
    },
    {
      "id": "m",
      "label": "M",
      "sub": "merge commit",
      "icon": "🔀",
      "x": 720,
      "y": 100
    },
    {
      "id": "d2",
      "label": "D'",
      "sub": "rebased (new hash)",
      "icon": "🟩",
      "w": 170,
      "x": 720,
      "y": 400
    },
    {
      "id": "e2",
      "label": "E'",
      "sub": "rebased (new hash)",
      "icon": "🟩",
      "w": 170,
      "x": 900,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Merge",
      "steps": [
        {
          "from": "f",
          "to": "c",
          "label": "main moved on (F)",
          "note": "Both branches have new commits since C."
        },
        {
          "from": "e",
          "to": "d",
          "label": "feature: D ← E",
          "note": "Your feature work."
        },
        {
          "from": "m",
          "to": "f",
          "label": "parent 1: F",
          "note": "Git merge feature creates M with two parents."
        },
        {
          "from": "m",
          "to": "e",
          "label": "parent 2: E",
          "kind": "ok",
          "note": "History shows exactly what happened; no hashes change.",
          "vars": {
            "History": "merge commit M"
          }
        }
      ]
    },
    {
      "name": "Rebase",
      "steps": [
        {
          "at": "d",
          "label": "git rebase main",
          "note": "Take D and E, replay them on top of F."
        },
        {
          "from": "d2",
          "to": "f",
          "label": "D' (parent F)",
          "note": "Same change as D, new parent → new hash."
        },
        {
          "from": "e2",
          "to": "d2",
          "label": "E' (parent D')",
          "note": "Conflicts, if any, are resolved per commit."
        },
        {
          "at": "e2",
          "label": "linear history",
          "kind": "ok",
          "note": "Main can now fast-forward to E'.",
          "vars": {
            "History": "linear"
          }
        },
        {
          "at": "d",
          "label": "old D, E abandoned",
          "kind": "warn",
          "note": "If teammates had D and E, their history now diverges: never rebase shared commits."
        }
      ]
    }
  ]
};
