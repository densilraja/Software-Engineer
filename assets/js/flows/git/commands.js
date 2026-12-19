FLOWS["git/commands"] = {
  "title": "Fixing the delivery fee bug: where each git command moves the change",
  "nodes": [
    {
      "id": "wt",
      "label": "Working tree",
      "sub": "your edited files",
      "icon": "📝",
      "x": 120,
      "y": 250
    },
    {
      "id": "stage",
      "label": "Staging area",
      "sub": "index",
      "icon": "🗂️",
      "x": 370,
      "y": 250
    },
    {
      "id": "local",
      "label": "Local repo",
      "sub": ".git commits",
      "icon": "📚",
      "x": 620,
      "y": 250
    },
    {
      "id": "remote",
      "label": "Remote",
      "sub": "origin (GitHub)",
      "icon": "☁️",
      "x": 880,
      "y": 250
    },
    {
      "id": "stash",
      "label": "Stash",
      "sub": "WIP shelf",
      "icon": "📥",
      "x": 370,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Save & share",
      "steps": [
        {
          "from": "wt",
          "to": "stage",
          "label": "git add",
          "note": "Choose what goes into the next commit.",
          "vars": {
            "Staged": "FeeCalculator.java"
          }
        },
        {
          "from": "stage",
          "to": "local",
          "label": "git commit -m",
          "kind": "ok",
          "note": "A snapshot is saved locally with a message.",
          "vars": {
            "Commit": "a1b2c3 \"fix fee under 3 km\""
          }
        },
        {
          "from": "local",
          "to": "remote",
          "label": "git push",
          "kind": "ok",
          "note": "Share commits with others.",
          "vars": {
            "origin": "has a1b2c3"
          }
        },
        {
          "from": "remote",
          "to": "local",
          "label": "git fetch",
          "note": "Download others' commits without touching your files.",
          "vars": {
            "Fetched": "2 commits from teammates"
          }
        },
        {
          "from": "local",
          "to": "wt",
          "label": "git pull (= fetch + rebase/merge)",
          "note": "Bring them into your branch and files.",
          "vars": {
            "Branch": "up to date"
          }
        }
      ]
    },
    {
      "name": "Undo",
      "steps": [
        {
          "from": "stage",
          "to": "wt",
          "label": "git restore --staged",
          "note": "Unstage, keep the edit.",
          "vars": {
            "Staged": "nothing"
          }
        },
        {
          "from": "local",
          "to": "stage",
          "label": "git reset --soft HEAD~1",
          "kind": "warn",
          "note": "Undo the commit but keep changes staged (unpushed only).",
          "vars": {
            "Commit": "undone, changes staged"
          }
        },
        {
          "from": "local",
          "to": "remote",
          "label": "git revert <sha> + push",
          "kind": "ok",
          "note": "On shared branches, add an undo commit instead of rewriting history.",
          "vars": {
            "New_commit": "revert of a1b2c3"
          }
        },
        {
          "from": "wt",
          "to": "stash",
          "label": "git stash",
          "note": "Shelve unfinished work…",
          "vars": {
            "Stash": "1 entry"
          }
        },
        {
          "from": "stash",
          "to": "wt",
          "label": "git stash pop",
          "kind": "ok",
          "note": "…and bring it back later.",
          "vars": {
            "Stash": "0 entries"
          }
        }
      ]
    }
  ]
};
