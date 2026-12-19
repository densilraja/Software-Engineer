FLOWS["terraform/terraform-cicd"] = {
  "title": "Plan on pull request, apply on merge, OIDC credentials",
  "nodes": [
    {
      "id": "dev",
      "label": "Engineer",
      "sub": "opens PR",
      "icon": "👩‍💻",
      "x": 100,
      "y": 120
    },
    {
      "id": "gh",
      "label": "GitHub Actions",
      "sub": "workflow",
      "icon": "⚙️",
      "w": 170,
      "x": 360,
      "y": 120
    },
    {
      "id": "oidc",
      "label": "AWS STS",
      "sub": "AssumeRoleWithWebIdentity",
      "icon": "🎫",
      "w": 210,
      "x": 360,
      "y": 340
    },
    {
      "id": "policy",
      "label": "Policy check",
      "sub": "OPA / Checkov",
      "icon": "🧑‍⚖️",
      "x": 640,
      "y": 120
    },
    {
      "id": "pr",
      "label": "PR comment",
      "sub": "plan: +1 ~2",
      "icon": "💬",
      "x": 880,
      "y": 120,
      "w": 140
    },
    {
      "id": "rev",
      "label": "Reviewer",
      "sub": "approves",
      "icon": "✅",
      "x": 880,
      "y": 300,
      "w": 140
    },
    {
      "id": "aws",
      "label": "AWS prod",
      "icon": "☁️",
      "x": 640,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Pull request",
      "steps": [
        {
          "from": "dev",
          "to": "gh",
          "label": "push branch",
          "note": "Changes under infra/ trigger the workflow."
        },
        {
          "from": "gh",
          "to": "oidc",
          "label": "OIDC token → read-only role",
          "note": "No stored keys: GitHub's signed token is exchanged for temporary credentials."
        },
        {
          "from": "gh",
          "to": "policy",
          "label": "fmt · validate · plan",
          "note": "The plan JSON is checked against policies (no public buckets, etc.).",
          "vars": {
            "Plan": "+1 ~2 -0"
          }
        },
        {
          "from": "policy",
          "to": "pr",
          "label": "post plan",
          "kind": "ok",
          "note": "Reviewers see exactly what will change."
        },
        {
          "from": "rev",
          "to": "pr",
          "label": "approve",
          "kind": "ok",
          "note": "Approve",
          "vars": {
            "Approved": "yes"
          }
        }
      ]
    },
    {
      "name": "Merge",
      "steps": [
        {
          "from": "rev",
          "to": "gh",
          "label": "merge to main",
          "note": "The prod environment requires approval in GitHub."
        },
        {
          "from": "gh",
          "to": "oidc",
          "label": "assume apply role",
          "note": "The role trusts only main branch of this repo."
        },
        {
          "from": "gh",
          "to": "aws",
          "label": "terraform apply",
          "kind": "ok",
          "note": "Only CI changes prod; humans don't apply from laptops.",
          "vars": {
            "Applied_by": "CI only"
          }
        }
      ]
    }
  ]
};
