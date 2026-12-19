FLOWS["zepto-devops"] = {
  "title": "From commit to running stack",
  "nodes": [
    {
      "id": "dev",
      "label": "Developer",
      "sub": "git push",
      "icon": "🧑‍💻",
      "x": 100,
      "y": 260
    },
    {
      "id": "ci",
      "label": "GitHub Actions",
      "sub": "verify",
      "icon": "⚙️",
      "x": 320,
      "y": 260
    },
    {
      "id": "tests",
      "label": "Tests + gates",
      "sub": "unit, IT, JaCoCo",
      "icon": "🧪",
      "x": 320,
      "y": 90
    },
    {
      "id": "tag",
      "label": "Tag v1.2.0",
      "sub": "release",
      "icon": "🏷️",
      "x": 540,
      "y": 260
    },
    {
      "id": "ghcr",
      "label": "GHCR",
      "sub": "images",
      "icon": "📦",
      "x": 760,
      "y": 260
    },
    {
      "id": "server",
      "label": "Server",
      "sub": "docker compose",
      "icon": "🖥️",
      "x": 760,
      "y": 430
    },
    {
      "id": "stack",
      "label": "Running stack",
      "sub": "5 containers",
      "icon": "🐳",
      "x": 540,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Ship a change",
      "steps": [
        {
          "from": "dev",
          "to": "ci",
          "label": "push / PR",
          "note": "CI starts only for the paths that changed (backend or frontend)."
        },
        {
          "from": "ci",
          "to": "tests",
          "label": "./mvnw verify",
          "note": "Static analysis, unit tests, Testcontainers ITs, coverage gates.",
          "kind": "ok"
        },
        {
          "from": "dev",
          "to": "tag",
          "label": "git tag v1.2.0",
          "note": "A version tag means \"release this commit\"."
        },
        {
          "from": "tag",
          "to": "ghcr",
          "label": "build + push images",
          "note": "release.yml builds both images with SBOM and provenance and pushes them to GHCR.",
          "kind": "ok"
        },
        {
          "from": "server",
          "to": "ghcr",
          "label": "docker compose pull",
          "note": "The server pulls the new images."
        },
        {
          "from": "server",
          "to": "stack",
          "label": "up -d",
          "note": "Containers restart in dependency order with health checks.",
          "kind": "ok"
        }
      ]
    }
  ]
};
