FLOWS["devsecops/image-iac-scanning"] = {
  "title": "Trivy blocking a vulnerable image in CI",
  "nodes": [
    {
      "id": "dk",
      "label": "docker build",
      "sub": "order-api:1.4",
      "icon": "🐳",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 260
    },
    {
      "id": "tr",
      "label": "Trivy Scan",
      "sub": "CVE DB",
      "icon": "🛡️",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "ecr",
      "label": "ECR Registry",
      "sub": "push allowed",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Blocked CVE",
      "steps": [
        {
          "from": "dk",
          "to": "tr",
          "label": "scan image",
          "note": "Trivy inspects OS libs and Spring JARs.",
          "vars": {
            "Critical": "1 (CVE)"
          }
        },
        {
          "at": "tr",
          "label": "exit 1 (blocked)",
          "kind": "err",
          "note": "Build fails before the vulnerable image can be pushed to ECR.",
          "vars": {
            "Pushed": "No"
          }
        }
      ]
    },
    {
      "name": "Patched & clean",
      "steps": [
        {
          "from": "dk",
          "to": "tr",
          "label": "bump base image",
          "note": "Developer updates base image and re-runs.",
          "vars": {
            "Critical": "0"
          }
        },
        {
          "from": "tr",
          "to": "ecr",
          "label": "push to ECR",
          "kind": "ok",
          "note": "Clean image is pushed to the registry.",
          "vars": {
            "Pushed": "Yes"
          }
        }
      ]
    }
  ]
};
