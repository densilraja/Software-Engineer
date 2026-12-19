FLOWS["git/remotes"] = {
  "title": "A rejected push, fetching, rebasing and pushing again",
  "nodes": [
    {
      "id": "you",
      "label": "Your clone",
      "sub": "main: A-B-X",
      "icon": "💻",
      "w": 170,
      "x": 120,
      "y": 120
    },
    {
      "id": "tracking",
      "label": "origin/main",
      "sub": "last fetched: B",
      "icon": "🔖",
      "w": 170,
      "x": 120,
      "y": 380
    },
    {
      "id": "origin",
      "label": "GitHub (origin)",
      "sub": "main: A-B-Y",
      "icon": "☁️",
      "w": 180,
      "x": 520,
      "y": 250
    },
    {
      "id": "mate",
      "label": "Teammate",
      "sub": "pushed Y",
      "icon": "🧑‍💻",
      "w": 160,
      "x": 880,
      "y": 120
    },
    {
      "id": "fwl",
      "label": "--force-with-lease",
      "sub": "safety check",
      "icon": "🛡️",
      "w": 180,
      "x": 880,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Sync",
      "steps": [
        {
          "from": "mate",
          "to": "origin",
          "label": "push Y",
          "note": "A teammate pushes first."
        },
        {
          "from": "you",
          "to": "origin",
          "label": "git push (X)",
          "note": "Your main has X on top of B."
        },
        {
          "from": "origin",
          "to": "you",
          "label": "rejected: non-fast-forward",
          "kind": "err",
          "note": "Origin has Y, which you don't have.",
          "vars": {
            "Push": "rejected"
          }
        },
        {
          "from": "origin",
          "to": "tracking",
          "label": "git fetch → origin/main = Y",
          "note": "Fetch downloads Y without touching your branch."
        },
        {
          "from": "tracking",
          "to": "you",
          "label": "git rebase origin/main → A-B-Y-X'",
          "note": "Replay your commit on top (or merge).",
          "vars": {
            "History": "A-B-Y-X'"
          }
        },
        {
          "from": "you",
          "to": "origin",
          "label": "git push",
          "kind": "ok",
          "note": "Now a fast-forward: accepted.",
          "vars": {
            "Push": "accepted"
          }
        }
      ]
    },
    {
      "name": "Force push safely",
      "steps": [
        {
          "at": "you",
          "label": "rebased own feature branch",
          "note": "Rewritten history on your private branch needs a force push."
        },
        {
          "from": "you",
          "to": "fwl",
          "label": "push --force-with-lease",
          "note": "Git checks the remote still points where you last fetched."
        },
        {
          "from": "fwl",
          "to": "origin",
          "label": "unchanged → overwrite ok",
          "kind": "ok",
          "note": "If someone had pushed meanwhile it would refuse, protecting their work.",
          "vars": {
            "Force_push": "safe"
          }
        }
      ]
    }
  ]
};
