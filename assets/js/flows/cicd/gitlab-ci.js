FLOWS["cicd/gitlab-ci"] = {
  "title": "GitLab CI pipeline with manual prod gate",
  "nodes": [
    {
      "id": "mr",
      "label": "Merge Request",
      "sub": ".gitlab-ci.yml",
      "icon": "🦊",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "rn",
      "label": "K8s Runner",
      "sub": "build + test",
      "icon": "⚙️",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "ar",
      "label": "Artifacts",
      "sub": "order.jar",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "pr",
      "label": "Prod Deploy",
      "sub": "when: manual",
      "icon": "🚀",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "MR → Prod",
      "steps": [
        {
          "from": "mr",
          "to": "rn",
          "label": "trigger pipeline",
          "note": "Runner spins up maven:3.9 container.",
          "vars": {
            "Stage": "build"
          }
        },
        {
          "from": "rn",
          "to": "ar",
          "label": "save JAR + JUnit",
          "kind": "ok",
          "note": "Tests pass; JAR stored as artifact.",
          "vars": {
            "Tests": "PASS"
          }
        },
        {
          "from": "ar",
          "to": "pr",
          "label": "manual approve",
          "kind": "ok",
          "note": "Lead clicks Approve on main -> deploys to prod.",
          "vars": {
            "Env": "production"
          }
        }
      ]
    }
  ]
};
