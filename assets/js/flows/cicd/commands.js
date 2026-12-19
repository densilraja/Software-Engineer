FLOWS["cicd/commands"] = {
  "title": "Push → workflow → tests → image → staging → approval → prod",
  "nodes": [
    {
      "id": "dev",
      "label": "git push",
      "icon": "👩‍💻",
      "x": 100,
      "y": 250
    },
    {
      "id": "gha",
      "label": "GitHub Actions",
      "sub": "ci-cd.yml",
      "icon": "⚙️",
      "w": 160,
      "x": 320,
      "y": 250
    },
    {
      "id": "test",
      "label": "./mvnw verify",
      "sub": "tests + coverage",
      "icon": "🧪",
      "w": 160,
      "x": 540,
      "y": 90
    },
    {
      "id": "img",
      "label": "ghcr.io image",
      "sub": ":<sha>",
      "icon": "🐳",
      "x": 540,
      "y": 250
    },
    {
      "id": "stg",
      "label": "staging",
      "sub": "auto deploy",
      "icon": "🧫",
      "x": 760,
      "y": 250
    },
    {
      "id": "prod",
      "label": "production",
      "sub": "required reviewer",
      "icon": "🏭",
      "x": 900,
      "y": 420,
      "w": 160
    },
    {
      "id": "gh",
      "label": "gh run watch",
      "sub": "--log-failed",
      "icon": "👀",
      "x": 320,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Pipeline",
      "steps": [
        {
          "from": "dev",
          "to": "gha",
          "label": "on: push main",
          "note": "The workflow triggers."
        },
        {
          "from": "gha",
          "to": "test",
          "label": "build & test",
          "kind": "ok",
          "note": "Build & test"
        },
        {
          "from": "gha",
          "to": "img",
          "label": "docker build-push",
          "note": "Tag with the commit SHA.",
          "vars": {
            "Image": "order-service:sha"
          }
        },
        {
          "from": "img",
          "to": "stg",
          "label": "deploy (OIDC role)",
          "kind": "ok",
          "note": "Deploy (OIDC role)"
        },
        {
          "from": "stg",
          "to": "prod",
          "label": "environment approval",
          "kind": "warn",
          "note": "A reviewer approves the production job.",
          "vars": {
            "Prod": "approved"
          }
        },
        {
          "from": "gh",
          "to": "gha",
          "label": "gh run watch / rerun --failed",
          "note": "Follow or retry runs from the terminal."
        }
      ]
    }
  ]
};
