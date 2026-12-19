FLOWS["git/branching"] = {
  "title": "Creating a branch, committing, and a detached HEAD",
  "nodes": [
    {
      "id": "a",
      "label": "A",
      "sub": "init",
      "icon": "⚪",
      "x": 100,
      "y": 250
    },
    {
      "id": "b",
      "label": "B",
      "sub": "",
      "icon": "⚪",
      "x": 300,
      "y": 250
    },
    {
      "id": "c",
      "label": "C",
      "sub": "",
      "icon": "⚪",
      "x": 500,
      "y": 250
    },
    {
      "id": "d",
      "label": "D",
      "sub": "on main",
      "icon": "🔵",
      "x": 700,
      "y": 120
    },
    {
      "id": "e",
      "label": "E",
      "sub": "on feature",
      "icon": "🟢",
      "x": 700,
      "y": 380
    },
    {
      "id": "main",
      "label": "main",
      "sub": "branch ref",
      "icon": "🏷️",
      "x": 900,
      "y": 120
    },
    {
      "id": "feat",
      "label": "feature/upi",
      "sub": "branch ref",
      "icon": "🏷️",
      "x": 900,
      "y": 380
    },
    {
      "id": "head",
      "label": "HEAD",
      "sub": "current",
      "icon": "👉",
      "x": 500,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Branch & commit",
      "steps": [
        {
          "from": "main",
          "to": "c",
          "label": "main → C",
          "note": "HEAD → main → C."
        },
        {
          "from": "feat",
          "to": "c",
          "label": "git switch -c feature/upi",
          "note": "A new pointer at the same commit; nothing copied."
        },
        {
          "from": "head",
          "to": "feat",
          "label": "HEAD → feature/upi",
          "note": "HEAD now names the feature branch."
        },
        {
          "from": "e",
          "to": "c",
          "label": "commit E (parent C)",
          "kind": "ok",
          "note": "A new commit…"
        },
        {
          "from": "feat",
          "to": "e",
          "label": "feature/upi → E",
          "kind": "ok",
          "note": "…and only the current branch moves.",
          "vars": {
            "feature_upi": "E"
          }
        },
        {
          "from": "d",
          "to": "c",
          "label": "teammate commits D on main",
          "note": "History diverges: C has two children."
        },
        {
          "from": "main",
          "to": "d",
          "label": "main → D",
          "note": "Two independent lines of work.",
          "vars": {
            "main": "D"
          }
        }
      ]
    },
    {
      "name": "Detached HEAD",
      "steps": [
        {
          "from": "head",
          "to": "b",
          "label": "git checkout B",
          "kind": "warn",
          "note": "HEAD points at a commit, not a branch."
        },
        {
          "at": "head",
          "label": "commit X here → no branch",
          "kind": "err",
          "note": "Switching away leaves X unreachable (reflog can still find it).",
          "vars": {
            "X": "unreachable soon"
          }
        },
        {
          "from": "head",
          "to": "b",
          "label": "git switch -c experiment",
          "kind": "ok",
          "note": "Create a branch to keep work done in detached HEAD.",
          "vars": {
            "X": "saved on experiment"
          }
        }
      ]
    }
  ]
};
