FLOWS["sdlc/code-review"] = {
  "title": "A pull request through automated checks and review",
  "nodes": [
    {
      "id": "dev",
      "label": "Developer",
      "sub": "feature branch",
      "icon": "🧑‍💻",
      "w": 160,
      "x": 100,
      "y": 250
    },
    {
      "id": "pr",
      "label": "Pull request",
      "sub": "#214 · 180 lines",
      "icon": "🔀",
      "w": 160,
      "x": 340,
      "y": 250
    },
    {
      "id": "ci",
      "label": "CI checks",
      "sub": "tests · lint · Sonar · CodeQL",
      "icon": "🤖",
      "w": 210,
      "x": 620,
      "y": 90
    },
    {
      "id": "rev",
      "label": "Reviewer",
      "sub": "teammate",
      "icon": "👀",
      "w": 160,
      "x": 620,
      "y": 410
    },
    {
      "id": "main",
      "label": "main",
      "sub": "protected branch",
      "icon": "🌳",
      "w": 160,
      "x": 890,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Review cycle",
      "steps": [
        {
          "from": "dev",
          "to": "pr",
          "label": "open PR + description",
          "note": "Context, linked ticket, how to test.",
          "vars": {
            "PR": "#412 add UPI intent"
          }
        },
        {
          "from": "pr",
          "to": "ci",
          "label": "run checks",
          "note": "Machines check style, tests, bugs and vulnerabilities first."
        },
        {
          "from": "ci",
          "to": "pr",
          "label": "SQL injection warning",
          "kind": "err",
          "note": "CodeQL flags string-concatenated SQL.",
          "vars": {
            "Warning": "SQL injection"
          }
        },
        {
          "from": "dev",
          "to": "pr",
          "label": "use parameterized query",
          "note": "Fixed in a new commit."
        },
        {
          "from": "ci",
          "to": "pr",
          "label": "all green ✓",
          "kind": "ok",
          "note": "Now worth a human's time.",
          "vars": {
            "Checks": "all green"
          }
        },
        {
          "from": "rev",
          "to": "pr",
          "label": "\"missing test for empty cart\" + nit",
          "kind": "warn",
          "note": "Reviewer focuses on behaviour, design and tests.",
          "vars": {
            "Comments": "2"
          }
        },
        {
          "from": "dev",
          "to": "pr",
          "label": "add test, reply",
          "note": "Author addresses comments."
        },
        {
          "from": "rev",
          "to": "pr",
          "label": "approve",
          "kind": "ok",
          "note": "Branch protection requires approval + green checks.",
          "vars": {
            "Approvals": "1"
          }
        },
        {
          "from": "pr",
          "to": "main",
          "label": "squash & merge",
          "kind": "ok",
          "note": "The deploy pipeline takes over.",
          "vars": {
            "Merged": "main"
          }
        }
      ]
    }
  ]
};
