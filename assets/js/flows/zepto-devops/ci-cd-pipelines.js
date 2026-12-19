FLOWS["zepto-devops/ci-cd-pipelines"] = {
  "title": "A pull request and a release",
  "nodes": [
    {
      "id": "pr",
      "label": "Pull request",
      "sub": "backend change",
      "icon": "🔀",
      "x": 100,
      "y": 260
    },
    {
      "id": "be",
      "label": "ci-backend",
      "sub": "mvnw verify",
      "icon": "☕",
      "x": 360,
      "y": 100
    },
    {
      "id": "fe",
      "label": "ci-frontend",
      "sub": "skipped",
      "icon": "⚛️",
      "x": 360,
      "y": 260
    },
    {
      "id": "san",
      "label": "ci-sanity",
      "sub": "fast gate",
      "icon": "⚡",
      "x": 360,
      "y": 420
    },
    {
      "id": "merge",
      "label": "main",
      "sub": "protected",
      "icon": "✅",
      "x": 620,
      "y": 260
    },
    {
      "id": "rel",
      "label": "release.yml",
      "sub": "tag v1.2.0",
      "icon": "🏷️",
      "x": 860,
      "y": 260
    },
    {
      "id": "ghcr",
      "label": "GHCR",
      "sub": "2 images",
      "icon": "📦",
      "x": 860,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Pull request",
      "steps": [
        {
          "from": "pr",
          "to": "san",
          "label": "sanity suites",
          "note": "Fast feedback in a couple of minutes."
        },
        {
          "from": "pr",
          "to": "be",
          "label": "full backend CI",
          "note": "Paths under zepto-backend changed, so the full verify runs, including Testcontainers.",
          "kind": "ok"
        },
        {
          "from": "pr",
          "to": "fe",
          "label": "path filter",
          "note": "No frontend files changed, so this workflow does not run."
        },
        {
          "from": "be",
          "to": "merge",
          "label": "all green",
          "note": "Checks pass and the PR can merge.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Release",
      "steps": [
        {
          "from": "merge",
          "to": "rel",
          "label": "git tag v1.2.0 && push",
          "note": "The tag triggers the release workflow."
        },
        {
          "from": "rel",
          "to": "ghcr",
          "label": "push zepto-backend:1.2.0",
          "note": "Matrix builds both images with SBOM and provenance.",
          "kind": "ok"
        }
      ]
    }
  ]
};
