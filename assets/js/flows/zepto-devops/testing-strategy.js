FLOWS["zepto-devops/testing-strategy"] = {
  "title": "What runs on ./mvnw verify",
  "nodes": [
    {
      "id": "mvn",
      "label": "mvnw verify",
      "sub": "one command",
      "icon": "⌨️",
      "x": 100,
      "y": 260
    },
    {
      "id": "lint",
      "label": "Spotless, Checkstyle",
      "sub": "PMD, SpotBugs",
      "icon": "🧹",
      "x": 340,
      "y": 100,
      "w": 170
    },
    {
      "id": "unit",
      "label": "Unit tests",
      "sub": "Surefire",
      "icon": "🧪",
      "x": 340,
      "y": 260
    },
    {
      "id": "it",
      "label": "Integration tests",
      "sub": "Failsafe",
      "icon": "🐳",
      "x": 340,
      "y": 420
    },
    {
      "id": "mysql",
      "label": "MySQL 8.4",
      "sub": "Testcontainers",
      "icon": "🗄️",
      "x": 620,
      "y": 420
    },
    {
      "id": "jacoco",
      "label": "JaCoCo",
      "sub": "merge + check",
      "icon": "📏",
      "x": 620,
      "y": 260
    },
    {
      "id": "green",
      "label": "Build result",
      "sub": "pass / fail",
      "icon": "✅",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Full run",
      "steps": [
        {
          "from": "mvn",
          "to": "lint",
          "label": "static analysis",
          "note": "Formatting and code rules fail fast before any test runs."
        },
        {
          "from": "mvn",
          "to": "unit",
          "label": "~50 test classes",
          "note": "Services with mocks, controllers with MockMvc, utilities."
        },
        {
          "from": "mvn",
          "to": "it",
          "label": "11 ITs",
          "note": "Real Spring context, real security filters, real database."
        },
        {
          "from": "it",
          "to": "mysql",
          "label": "start container",
          "note": "Testcontainers starts mysql:8.4; Flyway applies V1 to V7 on it.",
          "kind": "ok"
        },
        {
          "from": "unit",
          "to": "jacoco",
          "label": "jacoco.exec",
          "note": "Unit coverage recorded."
        },
        {
          "from": "it",
          "to": "jacoco",
          "label": "jacoco-it.exec",
          "note": "IT coverage recorded and merged."
        },
        {
          "from": "jacoco",
          "to": "green",
          "label": "80/70, 90 on core",
          "note": "Below threshold fails the build even if all tests pass.",
          "kind": "ok"
        }
      ]
    }
  ]
};
