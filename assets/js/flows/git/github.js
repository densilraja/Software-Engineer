FLOWS["git/github"] = {
  "title": "Fork → branch → PR → checks → review → squash merge → release",
  "nodes": [
    {
      "id": "dev",
      "label": "You",
      "sub": "gh CLI",
      "icon": "👩‍💻",
      "x": 110,
      "y": 250
    },
    {
      "id": "fork",
      "label": "Your fork / branch",
      "sub": "feature/payments",
      "icon": "🍴",
      "w": 180,
      "x": 360,
      "y": 110
    },
    {
      "id": "pr",
      "label": "Pull request #57",
      "sub": "Closes #42",
      "icon": "🔀",
      "w": 170,
      "x": 360,
      "y": 390
    },
    {
      "id": "ci",
      "label": "GitHub Actions",
      "sub": "ci.yml checks",
      "icon": "⚙️",
      "w": 160,
      "x": 640,
      "y": 390
    },
    {
      "id": "rev",
      "label": "Reviewer",
      "sub": "CODEOWNERS",
      "icon": "🧑‍⚖️",
      "x": 640,
      "y": 110
    },
    {
      "id": "main",
      "label": "main",
      "sub": "protected",
      "icon": "🛡️",
      "x": 880,
      "y": 250
    },
    {
      "id": "rel",
      "label": "Release v1.5.0",
      "sub": "notes + jar",
      "icon": "🏷️",
      "x": 880,
      "y": 440,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "PR flow",
      "steps": [
        {
          "from": "dev",
          "to": "fork",
          "label": "gh repo fork --clone; git push -u",
          "note": "Work on a branch (in a fork if you can't push upstream)."
        },
        {
          "from": "dev",
          "to": "pr",
          "label": "gh pr create --reviewer asha",
          "note": "Open a PR describing the change.",
          "vars": {
            "PR": "open"
          }
        },
        {
          "from": "pr",
          "to": "ci",
          "label": "checks run",
          "note": "Required status checks: build, tests, CodeQL."
        },
        {
          "from": "ci",
          "to": "pr",
          "label": "✓ all green",
          "kind": "ok",
          "note": "✓ all green",
          "vars": {
            "Checks": "green"
          }
        },
        {
          "from": "rev",
          "to": "pr",
          "label": "gh pr review --approve",
          "kind": "ok",
          "note": "Branch protection requires an approval."
        },
        {
          "from": "pr",
          "to": "main",
          "label": "gh pr merge --squash --delete-branch",
          "kind": "ok",
          "note": "One clean commit lands on main; issue #42 auto-closes.",
          "vars": {
            "main": "merged"
          }
        },
        {
          "from": "main",
          "to": "rel",
          "label": "gh release create v1.5.0 --generate-notes",
          "kind": "ok",
          "note": "Tag + release notes + attached artifacts.",
          "vars": {
            "Release": "v1.5.0"
          }
        }
      ]
    }
  ]
};
