FLOWS["git/internals"] = {
  "title": "git add and git commit creating objects",
  "nodes": [
    {
      "id": "wd",
      "label": "Working directory",
      "sub": "README.md edited",
      "icon": "📝",
      "w": 190,
      "x": 130,
      "y": 100
    },
    {
      "id": "index",
      "label": "Staging area",
      "sub": ".git/index",
      "icon": "📋",
      "w": 170,
      "x": 130,
      "y": 300
    },
    {
      "id": "blob",
      "label": "blob 3b18e5",
      "sub": "file content",
      "icon": "🟫",
      "w": 160,
      "x": 470,
      "y": 100
    },
    {
      "id": "tree",
      "label": "tree 4b825d",
      "sub": "README.md → 3b18e5",
      "icon": "🌲",
      "w": 200,
      "x": 470,
      "y": 300
    },
    {
      "id": "commit",
      "label": "commit a1f9c2",
      "sub": "tree, parent, msg",
      "icon": "🔵",
      "w": 180,
      "x": 800,
      "y": 300
    },
    {
      "id": "parent",
      "label": "commit 9fceb0",
      "sub": "previous",
      "icon": "⚪",
      "w": 170,
      "x": 800,
      "y": 460
    },
    {
      "id": "main",
      "label": "main → a1f9c2",
      "sub": "refs/heads/main",
      "icon": "🏷️",
      "w": 180,
      "x": 800,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "add + commit",
      "steps": [
        {
          "from": "wd",
          "to": "blob",
          "label": "git add README.md",
          "note": "Git hashes the content and stores a blob object.",
          "vars": {
            "Blob": "3b18e5"
          }
        },
        {
          "from": "wd",
          "to": "index",
          "label": "index records path → 3b18e5",
          "note": "The staging area now describes the next snapshot."
        },
        {
          "from": "index",
          "to": "tree",
          "label": "git commit: write tree",
          "note": "The index becomes tree objects (directories)."
        },
        {
          "from": "tree",
          "to": "commit",
          "label": "commit object",
          "note": "Points to the root tree…",
          "vars": {
            "Commit": "new"
          }
        },
        {
          "from": "commit",
          "to": "parent",
          "label": "parent 9fceb0",
          "note": "…and to its parent commit, forming the history DAG."
        },
        {
          "from": "main",
          "to": "commit",
          "label": "branch moves",
          "kind": "ok",
          "note": "Updating a branch is just writing a new hash into a file.",
          "vars": {
            "main": "moved"
          }
        }
      ]
    }
  ]
};
