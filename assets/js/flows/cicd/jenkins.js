FLOWS["cicd/jenkins"] = {
  "title": "Webhook to Jenkins, a Kubernetes agent pod and a manual gate",
  "nodes": [
    {
      "id": "git",
      "label": "Git server",
      "sub": "webhook",
      "icon": "🐙",
      "x": 100,
      "y": 250
    },
    {
      "id": "ctrl",
      "label": "Jenkins controller",
      "sub": "multibranch job",
      "icon": "🎩",
      "w": 180,
      "x": 340,
      "y": 250
    },
    {
      "id": "k8s",
      "label": "Kubernetes",
      "sub": "agent pod",
      "icon": "☸️",
      "x": 600,
      "y": 90
    },
    {
      "id": "agent",
      "label": "Agent pod",
      "sub": "maven + kaniko",
      "icon": "🐳",
      "w": 160,
      "x": 600,
      "y": 250
    },
    {
      "id": "sonar",
      "label": "SonarQube",
      "sub": "quality gate",
      "icon": "📏",
      "w": 150,
      "x": 860,
      "y": 90
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "orders:4c1e2a9",
      "icon": "📦",
      "w": 160,
      "x": 860,
      "y": 250
    },
    {
      "id": "approver",
      "label": "Release manager",
      "sub": "input step",
      "icon": "🧑‍💼",
      "w": 170,
      "x": 600,
      "y": 430
    },
    {
      "id": "prod",
      "label": "Prod cluster",
      "sub": "helm upgrade",
      "icon": "🚀",
      "w": 160,
      "x": 860,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Pipeline",
      "steps": [
        {
          "from": "git",
          "to": "ctrl",
          "label": "push webhook",
          "note": "Multibranch pipelines find the Jenkinsfile on each branch."
        },
        {
          "from": "ctrl",
          "to": "k8s",
          "label": "request agent pod",
          "note": "The Kubernetes plugin creates a fresh pod per build.",
          "vars": {
            "Agent": "fresh pod"
          }
        },
        {
          "from": "ctrl",
          "to": "agent",
          "label": "run stages",
          "note": "Build & test run in the maven container."
        },
        {
          "from": "agent",
          "to": "sonar",
          "label": "parallel: Sonar + dependency check",
          "kind": "ok",
          "note": "Quality stages run in parallel."
        },
        {
          "from": "agent",
          "to": "reg",
          "label": "kaniko builds & pushes image",
          "kind": "ok",
          "note": "No Docker daemon needed inside the pod.",
          "vars": {
            "Image": "pushed"
          }
        },
        {
          "from": "ctrl",
          "to": "approver",
          "label": "input: deploy to prod?",
          "kind": "warn",
          "note": "The pipeline pauses for a human decision.",
          "vars": {
            "Waiting_for": "approval"
          }
        },
        {
          "from": "approver",
          "to": "ctrl",
          "label": "Proceed",
          "note": "Approved."
        },
        {
          "from": "agent",
          "to": "prod",
          "label": "helm upgrade with kubeconfig credential",
          "kind": "ok",
          "note": "Credentials are injected only for this step and masked in logs.",
          "vars": {
            "Prod": "upgraded"
          }
        }
      ]
    }
  ]
};
