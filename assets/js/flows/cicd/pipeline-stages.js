FLOWS["cicd/pipeline-stages"] = {
  "title": "A commit flowing through CI/CD, and a failing stage",
  "nodes": [
    {
      "id": "push",
      "label": "git push",
      "sub": "PR #214",
      "icon": "⬆️",
      "x": 90,
      "y": 100
    },
    {
      "id": "build",
      "label": "Build",
      "sub": "mvn package",
      "icon": "🔨",
      "x": 300,
      "y": 100
    },
    {
      "id": "test",
      "label": "Unit + static",
      "sub": "tests · lint · SAST",
      "icon": "🧪",
      "w": 160,
      "x": 520,
      "y": 100
    },
    {
      "id": "pkg",
      "label": "Package",
      "sub": "image :4c1e2a9",
      "icon": "📦",
      "x": 760,
      "y": 100
    },
    {
      "id": "staging",
      "label": "Deploy staging",
      "sub": "+ E2E smoke",
      "icon": "🧫",
      "w": 160,
      "x": 760,
      "y": 280
    },
    {
      "id": "gate",
      "label": "Approval gate",
      "sub": "delivery",
      "icon": "🚦",
      "w": 150,
      "x": 520,
      "y": 280
    },
    {
      "id": "prod",
      "label": "Deploy prod",
      "sub": "canary → 100%",
      "icon": "🚀",
      "w": 160,
      "x": 300,
      "y": 280
    },
    {
      "id": "verify",
      "label": "Verify",
      "sub": "SLOs, auto-rollback",
      "icon": "📈",
      "w": 170,
      "x": 90,
      "y": 280
    },
    {
      "id": "dev",
      "label": "Developer",
      "sub": "notified",
      "icon": "🧑‍💻",
      "x": 520,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Green path",
      "steps": [
        {
          "from": "push",
          "to": "build",
          "label": "trigger",
          "note": "Every push runs the pipeline."
        },
        {
          "from": "build",
          "to": "test",
          "label": "compiled",
          "note": "Cheapest checks first for fast feedback."
        },
        {
          "from": "test",
          "to": "pkg",
          "label": "green",
          "kind": "ok",
          "note": "Build the artifact once, tagged with the commit SHA.",
          "vars": {
            "Image": "sha 4f2c1e"
          }
        },
        {
          "from": "pkg",
          "to": "staging",
          "label": "promote image",
          "note": "The same image goes to staging…"
        },
        {
          "from": "staging",
          "to": "gate",
          "label": "smoke tests pass",
          "kind": "ok",
          "note": "Continuous delivery waits for a click; continuous deployment skips this gate."
        },
        {
          "from": "gate",
          "to": "prod",
          "label": "approved",
          "note": "…and then to production.",
          "vars": {
            "Prod": "deployed"
          }
        },
        {
          "from": "prod",
          "to": "verify",
          "label": "watch error rate & latency",
          "kind": "ok",
          "note": "Automated checks decide to continue or roll back."
        }
      ]
    },
    {
      "name": "Fail fast",
      "steps": [
        {
          "from": "push",
          "to": "build",
          "label": "trigger",
          "note": "Another change."
        },
        {
          "from": "build",
          "to": "test",
          "label": "compiled",
          "note": "Tests run."
        },
        {
          "at": "test",
          "label": "2 tests fail",
          "kind": "err",
          "note": "The pipeline stops here; nothing is packaged or deployed.",
          "vars": {
            "Tests": "2 failed"
          }
        },
        {
          "from": "test",
          "to": "dev",
          "label": "red build in 3 min",
          "kind": "warn",
          "note": "Fast feedback while context is fresh; main stays releasable.",
          "vars": {
            "Feedback_in": "3 min"
          }
        }
      ]
    }
  ]
};
