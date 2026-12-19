FLOWS["devops-projects/p11-devsecops"] = {
  "title": "Shift left pipeline",
  "nodes": [
    {
      "id": "git",
      "label": "Git push",
      "sub": "webhook",
      "icon": "🐙",
      "x": 100,
      "y": 260
    },
    {
      "id": "scan",
      "label": "gitleaks",
      "sub": "secrets",
      "icon": "🔑",
      "x": 280,
      "y": 100
    },
    {
      "id": "build",
      "label": "Maven",
      "sub": "test + Sonar",
      "icon": "🧪",
      "x": 280,
      "y": 420
    },
    {
      "id": "nexus",
      "label": "Nexus",
      "sub": "jar",
      "icon": "📦",
      "x": 500,
      "y": 420
    },
    {
      "id": "trivy",
      "label": "Trivy",
      "sub": "image CVEs",
      "icon": "🛡️",
      "x": 500,
      "y": 100
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "image",
      "icon": "🐳",
      "x": 720,
      "y": 260
    },
    {
      "id": "k8s",
      "label": "Kubernetes",
      "sub": "rollout",
      "icon": "☸️",
      "x": 900,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Release with checks",
      "steps": [
        {
          "from": "git",
          "to": "scan",
          "label": "secret scan",
          "note": "No keys found in the commit.",
          "kind": "ok"
        },
        {
          "from": "git",
          "to": "build",
          "label": "build, test, gate",
          "note": "Tests pass and the Sonar gate passes.",
          "kind": "ok"
        },
        {
          "from": "build",
          "to": "nexus",
          "label": "mvn deploy",
          "note": "The jar is published."
        },
        {
          "from": "build",
          "to": "trivy",
          "label": "docker build + scan",
          "note": "No HIGH or CRITICAL CVEs in the image.",
          "kind": "ok"
        },
        {
          "from": "trivy",
          "to": "reg",
          "label": "push",
          "note": "The scanned image is pushed."
        },
        {
          "from": "reg",
          "to": "k8s",
          "label": "set image + smoke",
          "note": "Rolled out and health check is UP.",
          "kind": "ok",
          "code": "trivy image --severity HIGH,CRITICAL --exit-code 1 registry.example.com/webapp:57\nkubectl rollout status deploy/webapp",
          "lang": "bash"
        }
      ]
    }
  ]
};
