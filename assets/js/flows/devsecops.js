FLOWS["devsecops"] = {
  "title": "DevSecOps pull-request pipeline",
  "nodes": [
    {
      "id": "pr",
      "label": "Git PR",
      "sub": "code + Dockerfile",
      "icon": "💻",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "gl",
      "label": "Gitleaks",
      "sub": "secret scan",
      "icon": "🔑",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "tr",
      "label": "Trivy",
      "sub": "image + IaC",
      "icon": "🛡️",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "cs",
      "label": "Cosign + OIDC",
      "sub": "sign & deploy",
      "icon": "🚀",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Secure build",
      "steps": [
        {
          "from": "pr",
          "to": "gl",
          "label": "scan diff",
          "kind": "ok",
          "note": "Gitleaks confirms zero API keys or private keys in commits.",
          "vars": {
            "Secrets": "0",
            "Gate": "PASS"
          }
        },
        {
          "from": "gl",
          "to": "tr",
          "label": "scan image + TF",
          "kind": "ok",
          "note": "Trivy finds 0 CRITICAL CVEs and 0 public S3 buckets.",
          "vars": {
            "Critical_CVEs": "0"
          }
        },
        {
          "from": "tr",
          "to": "cs",
          "label": "sign & deploy",
          "kind": "ok",
          "note": "Cosign signs image digest; OIDC deploys to EKS with zero static keys.",
          "vars": {
            "Signed": "Yes",
            "Static_Keys": "0"
          }
        }
      ]
    }
  ]
};
