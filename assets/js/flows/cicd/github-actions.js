FLOWS["cicd/github-actions"] = {
  "title": "A push triggering parallel matrix jobs, then a dependent image job",
  "nodes": [
    {
      "id": "push",
      "label": "push to main",
      "sub": "event",
      "icon": "⬆️",
      "w": 160,
      "x": 100,
      "y": 250
    },
    {
      "id": "wf",
      "label": "Workflow ci.yml",
      "sub": "on: push",
      "icon": "📜",
      "w": 170,
      "x": 330,
      "y": 250
    },
    {
      "id": "j17",
      "label": "test (java 17)",
      "sub": "runner #1",
      "icon": "🏃",
      "w": 170,
      "x": 590,
      "y": 90
    },
    {
      "id": "j21",
      "label": "test (java 21)",
      "sub": "runner #2",
      "icon": "🏃",
      "w": 170,
      "x": 590,
      "y": 250
    },
    {
      "id": "cache",
      "label": "Maven cache",
      "sub": "~/.m2",
      "icon": "🗃️",
      "w": 150,
      "x": 590,
      "y": 420
    },
    {
      "id": "img",
      "label": "image job",
      "sub": "needs: test",
      "icon": "🐳",
      "w": 160,
      "x": 860,
      "y": 170
    },
    {
      "id": "ghcr",
      "label": "GHCR",
      "sub": "image:sha",
      "icon": "📦",
      "x": 860,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Run",
      "steps": [
        {
          "from": "push",
          "to": "wf",
          "label": "trigger",
          "note": "The push event matches on: push branches: [main]."
        },
        {
          "from": "wf",
          "to": [
            "j17",
            "j21"
          ],
          "label": "matrix → 2 parallel jobs",
          "note": "Each job gets a fresh runner VM.",
          "vars": {
            "Jobs": "java17, java21"
          }
        },
        {
          "from": "cache",
          "to": "j17",
          "label": "restore dependencies",
          "kind": "ok",
          "note": "Cache hit: builds skip downloading the internet."
        },
        {
          "at": "j21",
          "label": "mvnw verify ✓",
          "kind": "ok",
          "note": "Both versions pass."
        },
        {
          "from": "j17",
          "to": "img",
          "label": "needs satisfied",
          "note": "The image job waits for all test jobs."
        },
        {
          "from": "img",
          "to": "ghcr",
          "label": "build & push :sha",
          "kind": "ok",
          "note": "Uses GITHUB_TOKEN with packages: write only for this job.",
          "vars": {
            "Image": "pushed"
          }
        }
      ]
    },
    {
      "name": "Failure",
      "steps": [
        {
          "at": "j21",
          "label": "test fails on 21",
          "kind": "err",
          "note": "A behaviour change in the newer JDK.",
          "vars": {
            "java21": "failed"
          }
        },
        {
          "from": "j21",
          "to": "wf",
          "label": "upload surefire reports",
          "note": "If: failure() keeps reports as artifacts for debugging."
        },
        {
          "at": "img",
          "label": "skipped",
          "kind": "warn",
          "note": "Needs: test blocks the image job; nothing broken gets published.",
          "vars": {
            "Image": "not published"
          }
        }
      ]
    }
  ]
};
