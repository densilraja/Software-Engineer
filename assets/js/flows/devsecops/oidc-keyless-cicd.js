FLOWS["devsecops/oidc-keyless-cicd"] = {
  "title": "Keyless GitHub Actions deploy via OIDC",
  "nodes": [
    {
      "id": "gh",
      "label": "GitHub Actions",
      "sub": "main branch",
      "icon": "🐙",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 260
    },
    {
      "id": "sts",
      "label": "AWS STS",
      "sub": "checks trust policy",
      "icon": "🔑",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "eks",
      "label": "AWS EKS / S3",
      "sub": "prod deploy",
      "icon": "☁️",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Assume role via OIDC",
      "steps": [
        {
          "from": "gh",
          "to": "sts",
          "label": "OIDC JWT (main)",
          "note": "Workflow requests AssumeRoleWithWebIdentity with signed JWT.",
          "vars": {
            "Static_Keys": "0"
          }
        },
        {
          "from": "sts",
          "to": "gh",
          "label": "15m temp creds",
          "kind": "ok",
          "note": "STS confirms repo + main branch match trust policy.",
          "vars": {
            "TTL": "15 min"
          }
        },
        {
          "from": "gh",
          "to": "eks",
          "label": "deploy v2.5",
          "kind": "ok",
          "note": "Deploys cleanly; token expires automatically right after.",
          "vars": {
            "Deploy": "Success"
          }
        }
      ]
    }
  ]
};
