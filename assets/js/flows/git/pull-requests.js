FLOWS["git/pull-requests"] = {
  "title": "pre-commit hook, PR checks, merge and a tagged release",
  "nodes": [
    {
      "id": "dev",
      "label": "git commit",
      "sub": "local",
      "icon": "🧑‍💻",
      "x": 100,
      "y": 250
    },
    {
      "id": "hook",
      "label": "pre-commit hook",
      "sub": "format · gitleaks",
      "icon": "🪝",
      "w": 170,
      "x": 330,
      "y": 90
    },
    {
      "id": "pr",
      "label": "Pull request",
      "sub": "Closes #123",
      "icon": "🔀",
      "w": 160,
      "x": 330,
      "y": 400
    },
    {
      "id": "ci",
      "label": "Status checks",
      "sub": "build · tests",
      "icon": "🤖",
      "w": 160,
      "x": 600,
      "y": 400
    },
    {
      "id": "protect",
      "label": "Branch protection",
      "sub": "1 approval + green",
      "icon": "🛡️",
      "w": 180,
      "x": 600,
      "y": 90
    },
    {
      "id": "main",
      "label": "main",
      "sub": "squash merged",
      "icon": "🌳",
      "x": 880,
      "y": 250
    },
    {
      "id": "tag",
      "label": "Tag v2.9.0",
      "sub": "release workflow",
      "icon": "🏷️",
      "w": 160,
      "x": 880,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Flow",
      "steps": [
        {
          "from": "dev",
          "to": "hook",
          "label": "commit with an AWS key",
          "note": "The hook runs before the commit is created."
        },
        {
          "from": "hook",
          "to": "dev",
          "label": "gitleaks: secret found",
          "kind": "err",
          "note": "Commit blocked locally; the secret never enters history.",
          "vars": {
            "Secret_leaked": "no (blocked)"
          }
        },
        {
          "from": "dev",
          "to": "pr",
          "label": "fixed → push → open PR",
          "note": "Description links the issue."
        },
        {
          "from": "pr",
          "to": "ci",
          "label": "run checks",
          "kind": "ok",
          "note": "CI enforces the same rules (hooks can be skipped)."
        },
        {
          "from": "pr",
          "to": "protect",
          "label": "approved + checks green",
          "kind": "ok",
          "note": "Protection rules satisfied."
        },
        {
          "from": "protect",
          "to": "main",
          "label": "squash and merge",
          "kind": "ok",
          "note": "One clean commit on main; issue #123 closes.",
          "vars": {
            "main": "merged"
          }
        },
        {
          "from": "main",
          "to": "tag",
          "label": "git tag -a v2.9.0 && push",
          "kind": "ok",
          "note": "The tag triggers a release pipeline that publishes artifacts and notes.",
          "vars": {
            "Tag": "v2.9.0"
          }
        }
      ]
    }
  ]
};
