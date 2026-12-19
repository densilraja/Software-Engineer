FLOWS["git"] = {
  "title": "Ravi's teammate adds UPI login: branch, PR, review, merge",
  "nodes": [
    {
      "id": "wd",
      "label": "Working dir",
      "sub": "edited files",
      "icon": "📝",
      "x": 110,
      "y": 120
    },
    {
      "id": "stage",
      "label": "Staging area",
      "sub": "index",
      "icon": "📥",
      "x": 300,
      "y": 120
    },
    {
      "id": "local",
      "label": "Local repo",
      "sub": ".git objects",
      "icon": "🗃️",
      "x": 490,
      "y": 120,
      "w": 140
    },
    {
      "id": "feature",
      "label": "feature/login",
      "sub": "branch",
      "icon": "🌿",
      "x": 300,
      "y": 230
    },
    {
      "id": "remote",
      "label": "origin (GitHub)",
      "sub": "remote repo",
      "icon": "☁️",
      "x": 780,
      "y": 120,
      "w": 165
    },
    {
      "id": "pr",
      "label": "Pull request",
      "sub": "review · CI",
      "icon": "🔀",
      "x": 780,
      "y": 300
    },
    {
      "id": "main",
      "label": "main",
      "sub": "protected",
      "icon": "🌳",
      "x": 500,
      "y": 430
    },
    {
      "id": "teammate",
      "label": "Teammate",
      "sub": "reviewer",
      "icon": "🧑‍🤝‍🧑",
      "x": 900,
      "y": 450,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Feature branch flow",
      "steps": [
        {
          "from": "main",
          "to": "feature",
          "label": "git switch -c feature/login",
          "note": "A branch is just a movable pointer to a commit, so creating one is instant.",
          "vars": {
            "Branch": "feature/login"
          }
        },
        {
          "at": "wd",
          "label": "edit files",
          "note": "Changes start in the working directory."
        },
        {
          "from": "wd",
          "to": "stage",
          "label": "git add -p",
          "note": "Stage exactly what belongs in the next commit."
        },
        {
          "from": "stage",
          "to": "local",
          "label": "git commit -m",
          "note": "A commit snapshot is stored: blobs (file contents) + tree (directory) + commit (author, message, parent pointer), all addressed by SHA hash.",
          "vars": {
            "Commits": "1"
          }
        },
        {
          "from": "local",
          "to": "remote",
          "label": "git push -u origin",
          "note": "Upload the commits and branch to GitHub."
        },
        {
          "from": "remote",
          "to": "pr",
          "label": "open PR",
          "note": "The pull request shows the diff against main and triggers CI.",
          "vars": {
            "PR": "#212 open"
          }
        },
        {
          "from": "pr",
          "to": "teammate",
          "label": "review request",
          "note": "Code review: correctness, readability, tests, security."
        },
        {
          "from": "teammate",
          "to": "pr",
          "label": "changes requested",
          "kind": "warn",
          "note": "Feedback arrives.",
          "vars": {
            "Review": "changes requested"
          }
        },
        {
          "from": "wd",
          "to": "remote",
          "label": "commit + push fix",
          "note": "Push more commits to the same branch and the PR updates automatically."
        },
        {
          "from": "teammate",
          "to": "pr",
          "label": "approved ✓",
          "kind": "ok",
          "note": "Approval plus green CI satisfies the branch protection rules.",
          "vars": {
            "Review": "approved"
          }
        },
        {
          "from": "pr",
          "to": "main",
          "label": "squash & merge",
          "kind": "ok",
          "note": "Main gets one tidy commit.",
          "vars": {
            "main": "merged"
          }
        }
      ]
    },
    {
      "name": "Rebase on latest main",
      "steps": [
        {
          "at": "main",
          "label": "main moved ahead",
          "note": "Someone merged while you worked."
        },
        {
          "from": "remote",
          "to": "local",
          "label": "git fetch origin",
          "note": "Fetch downloads new commits without touching your files.",
          "vars": {
            "main": "3 commits ahead"
          }
        },
        {
          "from": "main",
          "to": "feature",
          "label": "git rebase origin/main",
          "note": "Your commits are replayed on top of the latest main and get new SHAs."
        },
        {
          "at": "feature",
          "label": "resolve conflicts",
          "kind": "warn",
          "note": "Fix conflicts, git add, git rebase --continue."
        },
        {
          "from": "local",
          "to": "remote",
          "label": "git push --force-with-lease",
          "note": "Rewritten history needs a force push.",
          "vars": {
            "feature": "rebased"
          }
        }
      ]
    }
  ]
};
