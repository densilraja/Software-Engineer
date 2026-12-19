FLOWS["git/undoing"] = {
  "title": "reset rewrites history; revert adds an undo commit; reflog rescues",
  "nodes": [
    {
      "id": "b",
      "label": "B",
      "sub": "good",
      "icon": "⚪",
      "x": 100,
      "y": 250
    },
    {
      "id": "c",
      "label": "C",
      "sub": "bad commit",
      "icon": "🔴",
      "x": 330,
      "y": 250
    },
    {
      "id": "rev",
      "label": "C⁻¹",
      "sub": "revert of C",
      "icon": "↩️",
      "x": 560,
      "y": 100
    },
    {
      "id": "main",
      "label": "main",
      "sub": "branch",
      "icon": "🏷️",
      "x": 560,
      "y": 400
    },
    {
      "id": "reflog",
      "label": "reflog",
      "sub": "HEAD@{1} = C",
      "icon": "📒",
      "x": 830,
      "y": 400
    },
    {
      "id": "remote",
      "label": "origin/main",
      "sub": "shared",
      "icon": "☁️",
      "x": 830,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "Local: reset",
      "steps": [
        {
          "from": "main",
          "to": "c",
          "label": "main → C (not pushed)",
          "note": "A local mistake."
        },
        {
          "from": "main",
          "to": "b",
          "label": "git reset --soft HEAD~1",
          "kind": "warn",
          "note": "The branch pointer moves back; C's changes stay staged.",
          "vars": {
            "main": "B (C undone)"
          }
        },
        {
          "at": "c",
          "label": "C unreachable",
          "note": "No branch points to it any more."
        },
        {
          "from": "reflog",
          "to": "c",
          "label": "git reflog finds C",
          "kind": "ok",
          "note": "If you regret it: git switch -c rescue .",
          "vars": {
            "C": "rescued"
          }
        }
      ]
    },
    {
      "name": "Shared: revert",
      "steps": [
        {
          "from": "remote",
          "to": "c",
          "label": "C already pushed",
          "note": "Teammates may have it."
        },
        {
          "from": "rev",
          "to": "c",
          "label": "git revert C",
          "kind": "ok",
          "note": "A new commit with the inverse changes."
        },
        {
          "from": "main",
          "to": "rev",
          "label": "main → C⁻¹",
          "note": "History only moves forward.",
          "vars": {
            "main": "C then revert"
          }
        },
        {
          "from": "rev",
          "to": "remote",
          "label": "normal push",
          "kind": "ok",
          "note": "No force-push, nobody's history breaks."
        }
      ]
    }
  ]
};
