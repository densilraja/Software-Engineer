FLOWS["cicd"] = {
  "title": "A CI/CD pipeline from git push to production",
  "nodes": [
    {
      "id": "dev",
      "label": "Developer",
      "sub": "git push",
      "icon": "👩‍💻",
      "x": 90,
      "y": 90,
      "w": 140
    },
    {
      "id": "repo",
      "label": "GitHub",
      "sub": "webhook",
      "icon": "🐙",
      "x": 280,
      "y": 90,
      "w": 140
    },
    {
      "id": "build",
      "label": "Build",
      "sub": "mvn package",
      "icon": "🔨",
      "x": 470,
      "y": 90,
      "w": 140
    },
    {
      "id": "test",
      "label": "Test",
      "sub": "unit · integration",
      "icon": "🧪",
      "x": 660,
      "y": 90,
      "w": 150
    },
    {
      "id": "scan",
      "label": "Quality gate",
      "sub": "Sonar · Trivy",
      "icon": "🛡️",
      "x": 870,
      "y": 90,
      "w": 150
    },
    {
      "id": "registry",
      "label": "Registry",
      "sub": "image:sha",
      "icon": "📦",
      "x": 870,
      "y": 270,
      "w": 140
    },
    {
      "id": "staging",
      "label": "Staging",
      "sub": "smoke + e2e",
      "icon": "🧫",
      "x": 660,
      "y": 270,
      "w": 140
    },
    {
      "id": "approve",
      "label": "Approval",
      "sub": "manual gate",
      "icon": "✅",
      "x": 470,
      "y": 270,
      "w": 140
    },
    {
      "id": "prod",
      "label": "Production",
      "sub": "canary 10%",
      "icon": "🌐",
      "x": 470,
      "y": 440,
      "w": 150
    },
    {
      "id": "monitor",
      "label": "Monitoring",
      "sub": "SLO alerts",
      "icon": "📈",
      "x": 700,
      "y": 440,
      "w": 150
    },
    {
      "id": "rollback",
      "label": "Rollback",
      "sub": "previous image",
      "icon": "⏪",
      "x": 240,
      "y": 440,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Green pipeline",
      "steps": [
        {
          "from": "dev",
          "to": "repo",
          "label": "push / PR",
          "note": "Small, frequent merges to main: the core habit of Continuous Integration."
        },
        {
          "from": "repo",
          "to": "build",
          "label": "workflow triggered",
          "note": "A runner checks out the exact commit."
        },
        {
          "from": "build",
          "to": "test",
          "label": "artifact",
          "note": "Compile and package once."
        },
        {
          "from": "test",
          "to": "scan",
          "label": "tests ✓",
          "kind": "ok",
          "note": "Fail fast: unit tests first, slower integration tests (Testcontainers) next."
        },
        {
          "from": "scan",
          "to": "registry",
          "label": "docker push app:4f2c1e",
          "note": "Coverage, code smells, dependency CVEs and image scan pass."
        },
        {
          "from": "registry",
          "to": "staging",
          "label": "deploy",
          "note": "Continuous Delivery: every green build is deployable."
        },
        {
          "from": "staging",
          "to": "approve",
          "label": "e2e ✓",
          "kind": "ok",
          "note": "Smoke and end-to-end tests pass."
        },
        {
          "from": "approve",
          "to": "prod",
          "label": "release",
          "note": "With a manual approval this is Continuous Delivery."
        },
        {
          "from": "prod",
          "to": "monitor",
          "label": "canary metrics",
          "note": "Canary: 10% of traffic gets the new version while error rate and latency are compared with the old one."
        },
        {
          "from": "monitor",
          "to": "prod",
          "label": "healthy → 100%",
          "kind": "ok",
          "note": "Traffic shifts fully."
        }
      ]
    },
    {
      "name": "Failure paths",
      "steps": [
        {
          "from": "dev",
          "to": "repo",
          "label": "push",
          "note": "Another change."
        },
        {
          "from": "repo",
          "to": "build",
          "label": "triggered",
          "note": "Pipeline starts."
        },
        {
          "from": "build",
          "to": "test",
          "label": "artifact",
          "note": "Build passes."
        },
        {
          "from": "test",
          "to": "dev",
          "label": "❌ 2 tests failed",
          "kind": "err",
          "note": "The pipeline stops and the author is notified within minutes, while the change is still fresh in their head."
        },
        {
          "from": "dev",
          "to": "repo",
          "label": "fix pushed",
          "note": "Fix and push again."
        },
        {
          "from": "repo",
          "to": "prod",
          "label": "…pipeline green, released",
          "slow": true,
          "note": "This time everything passes and the canary starts."
        },
        {
          "from": "prod",
          "to": "monitor",
          "label": "5xx rate 4%",
          "kind": "err",
          "note": "Monitoring catches a problem that tests missed."
        },
        {
          "from": "monitor",
          "to": "rollback",
          "label": "auto rollback",
          "kind": "warn",
          "note": "Automated rollback to the previous image."
        },
        {
          "from": "rollback",
          "to": "prod",
          "label": "app:9a7b3d",
          "kind": "ok",
          "note": "Service restored."
        }
      ]
    }
  ]
};
