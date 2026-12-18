FLOWS["git/commands"] = {
  "title": "Where each command moves your changes: working tree → staging → local repo → remote",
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
          "note": "Choose what goes into the next commit."
        },
        {
          "from": "stage",
          "to": "local",
          "label": "git commit -m",
          "kind": "ok",
          "note": "A snapshot is saved locally with a message."
        },
        {
          "from": "local",
          "to": "remote",
          "label": "git push",
          "kind": "ok",
          "note": "Share commits with others."
        },
        {
          "from": "remote",
          "to": "local",
          "label": "git fetch",
          "note": "Download others' commits without touching your files."
        },
        {
          "from": "local",
          "to": "wt",
          "label": "git pull (= fetch + rebase/merge)",
          "note": "Bring them into your branch and files."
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
          "note": "Unstage, keep the edit."
        },
        {
          "from": "local",
          "to": "stage",
          "label": "git reset --soft HEAD~1",
          "kind": "warn",
          "note": "Undo the commit but keep changes staged (unpushed only)."
        },
        {
          "from": "local",
          "to": "remote",
          "label": "git revert <sha> + push",
          "kind": "ok",
          "note": "On shared branches, add an undo commit instead of rewriting history."
        },
        {
          "from": "wt",
          "to": "stash",
          "label": "git stash",
          "note": "Shelve unfinished work…"
        },
        {
          "from": "stash",
          "to": "wt",
          "label": "git stash pop",
          "kind": "ok",
          "note": "…and bring it back later."
        }
      ]
    }
  ]
};
