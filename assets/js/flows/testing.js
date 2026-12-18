FLOWS["testing"] = {
  "title": "From code change to green build",
  "nodes": [
    {
      "id": "dev",
      "label": "Developer",
      "sub": "git push",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "unit",
      "label": "Unit Tests",
      "sub": "JUnit + Mockito",
      "icon": "🧪",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "int",
      "label": "Integration",
      "sub": "Testcontainers",
      "icon": "🐳",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "cov",
      "label": "JaCoCo Gate",
      "sub": ">= 80% branch",
      "icon": "📊",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 355
    },
    {
      "id": "e2e",
      "label": "E2E Smoke",
      "sub": "critical flows",
      "icon": "🌐",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    },
    {
      "id": "prod",
      "label": "Deploy",
      "sub": "production",
      "icon": "🚀",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "CI pipeline",
      "steps": [
        {
          "from": "dev",
          "to": "unit",
          "label": "mvn test",
          "note": "Fast unit tests run first in milliseconds without starting Spring or Docker."
        },
        {
          "from": "unit",
          "to": "int",
          "label": "pass (240/240)",
          "kind": "ok",
          "note": "Integration tests verify real HTTP controllers and PostgreSQL queries via Testcontainers."
        },
        {
          "from": "int",
          "to": "cov",
          "label": "jacoco.exec",
          "note": "JaCoCo checks that branch coverage meets the repository threshold."
        },
        {
          "from": "cov",
          "to": "e2e",
          "label": "84% OK",
          "kind": "ok",
          "note": "A slim set of end-to-end tests runs against the staging environment."
        },
        {
          "from": "e2e",
          "to": "prod",
          "label": "green build",
          "kind": "ok",
          "note": "All quality gates passed — safe to deploy."
        }
      ]
    }
  ]
};
