FLOWS["sdlc/jira-workflow"] = {
  "title": "A Jira story from backlog to Done, linked to Git",
  "nodes": [
    {
      "id": "todo",
      "label": "To Do",
      "sub": "SHOP-142",
      "icon": "📋",
      "x": 110,
      "y": 130,
      "w": 140
    },
    {
      "id": "prog",
      "label": "In Progress",
      "sub": "assigned to you",
      "icon": "🛠️",
      "x": 340,
      "y": 130,
      "w": 170
    },
    {
      "id": "branch",
      "label": "Git branch",
      "sub": "feature/SHOP-142-upi",
      "icon": "🌿",
      "x": 340,
      "y": 360,
      "w": 200
    },
    {
      "id": "pr",
      "label": "Pull request",
      "sub": "CI + review",
      "icon": "🔀",
      "x": 600,
      "y": 360,
      "w": 160
    },
    {
      "id": "review",
      "label": "In Review",
      "sub": "linked PR",
      "icon": "👀",
      "x": 600,
      "y": 130,
      "w": 150
    },
    {
      "id": "qa",
      "label": "QA / Testing",
      "sub": "staging",
      "icon": "🧪",
      "x": 850,
      "y": 130,
      "w": 150
    },
    {
      "id": "done",
      "label": "Done",
      "sub": "meets DoD",
      "icon": "✅",
      "x": 850,
      "y": 360,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "todo",
          "to": "prog",
          "label": "start",
          "note": "The developer moves the story to In Progress and assigns it to themselves.",
          "vars": {
            "SHOP-142": "In Progress"
          }
        },
        {
          "from": "prog",
          "to": "branch",
          "label": "create branch from Jira",
          "note": "The branch name includes the issue key, so Jira links it automatically.",
          "vars": {
            "Branch": "SHOP-142-upi-intent"
          }
        },
        {
          "from": "branch",
          "to": "pr",
          "label": "git push, open PR",
          "note": "Commits like \"SHOP-142 add UPI intent flow\" show up on the issue."
        },
        {
          "from": "pr",
          "to": "review",
          "label": "auto-transition",
          "kind": "ok",
          "note": "An automation rule moves the issue to In Review when the PR opens.",
          "vars": {
            "SHOP-142": "In Review"
          }
        },
        {
          "from": "review",
          "to": "qa",
          "label": "PR merged → deploy to staging",
          "kind": "ok",
          "note": "After approval and green CI the PR is merged and deployed to staging.",
          "vars": {
            "Env": "staging"
          }
        },
        {
          "from": "qa",
          "to": "done",
          "label": "QA passed",
          "kind": "ok",
          "note": "QA checks the acceptance criteria. The issue moves to Done only when the Definition of Done is met.",
          "vars": {
            "SHOP-142": "Done"
          }
        }
      ]
    },
    {
      "name": "Bug found in QA",
      "steps": [
        {
          "from": "qa",
          "to": "prog",
          "label": "reopen",
          "kind": "err",
          "note": "QA finds the payment fails on a small phone. The issue goes back with steps to reproduce and a screenshot.",
          "vars": {
            "SHOP-142": "reopened (small phone)"
          }
        },
        {
          "from": "prog",
          "to": "pr",
          "label": "fix commit",
          "note": "The fix goes on the same branch or a small follow-up PR with the same key."
        },
        {
          "from": "pr",
          "to": "qa",
          "label": "redeploy",
          "kind": "ok",
          "note": "It returns to QA, passes and moves to Done.",
          "vars": {
            "SHOP-142": "Done"
          }
        }
      ]
    }
  ]
};
