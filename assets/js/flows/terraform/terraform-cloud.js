FLOWS["terraform/terraform-cloud"] = {
  "title": "Remote run",
  "nodes": [
    {
      "id": "dev",
      "label": "Developer",
      "sub": "terraform plan",
      "icon": "🧑‍💻",
      "x": 140,
      "y": 260
    },
    {
      "id": "hcp",
      "label": "HCP Terraform",
      "sub": "workspace shop-dev",
      "icon": "☁️",
      "x": 420,
      "y": 260
    },
    {
      "id": "lock",
      "label": "State + lock",
      "sub": "versioned",
      "icon": "🔒",
      "x": 420,
      "y": 440
    },
    {
      "id": "aws",
      "label": "AWS",
      "sub": "resources",
      "icon": "🟧",
      "x": 720,
      "y": 260
    },
    {
      "id": "pr",
      "label": "Pull request",
      "sub": "plan comment",
      "icon": "🐙",
      "x": 720,
      "y": 80
    }
  ],
  "scenarios": [
    {
      "name": "Plan and apply",
      "steps": [
        {
          "from": "dev",
          "to": "hcp",
          "label": "upload config",
          "note": "The CLI sends the config to the workspace."
        },
        {
          "from": "hcp",
          "to": "lock",
          "label": "lock state",
          "note": "The workspace locks state so no other run can apply.",
          "vars": {
            "Lock": "held by run"
          }
        },
        {
          "from": "hcp",
          "to": "aws",
          "label": "plan / apply",
          "note": "The run uses workspace variables and OIDC credentials.",
          "kind": "ok",
          "vars": {
            "Status": "applied"
          }
        },
        {
          "from": "hcp",
          "to": "pr",
          "label": "VCS driven",
          "note": "On a PR, the plan result shows as a check.",
          "kind": "ok",
          "code": "terraform {\n  cloud {\n    organization = \"example-org\"\n    workspaces { name = \"shop-dev\" }\n  }\n}",
          "lang": "hcl"
        }
      ]
    }
  ]
};
