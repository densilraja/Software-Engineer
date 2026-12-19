FLOWS["zepto-architecture/tech-stack"] = {
  "title": "How the stack fits together at build and run time",
  "nodes": [
    {
      "id": "code",
      "label": "Source code",
      "sub": "Java 21 + SQL",
      "icon": "💻",
      "x": 100,
      "y": 100
    },
    {
      "id": "maven",
      "label": "Maven verify",
      "sub": "tests + gates",
      "icon": "🧪",
      "x": 300,
      "y": 100
    },
    {
      "id": "image",
      "label": "Docker image",
      "sub": "JRE, non-root",
      "icon": "🐳",
      "x": 500,
      "y": 100
    },
    {
      "id": "compose",
      "label": "Compose",
      "sub": "one command",
      "icon": "🧩",
      "x": 700,
      "y": 100
    },
    {
      "id": "api",
      "label": "Spring Boot",
      "sub": ":8080 / :8081",
      "icon": "🍃",
      "x": 500,
      "y": 300
    },
    {
      "id": "flyway",
      "label": "Flyway",
      "sub": "V1..V7",
      "icon": "🛫",
      "x": 260,
      "y": 300
    },
    {
      "id": "mysql",
      "label": "MySQL",
      "sub": "InnoDB",
      "icon": "🗄️",
      "x": 760,
      "y": 300
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "cache, limits",
      "icon": "⚡",
      "x": 760,
      "y": 440
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "scrape metrics",
      "icon": "📈",
      "x": 260,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Build",
      "steps": [
        {
          "from": "code",
          "to": "maven",
          "label": "./mvnw verify",
          "note": "Spotless, Checkstyle, PMD, SpotBugs, unit tests, Testcontainers integration tests and JaCoCo thresholds all run. One failure fails the build."
        },
        {
          "from": "maven",
          "to": "image",
          "label": "docker build",
          "note": "The multi-stage Dockerfile builds the jar with the JDK, then copies only the extracted layers into a JRE image that runs as user zepto (uid 10001)."
        },
        {
          "from": "image",
          "to": "compose",
          "label": "docker compose up",
          "note": "Compose starts MySQL and Redis first and waits for their health checks before starting the backend.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Startup",
      "steps": [
        {
          "from": "compose",
          "to": "api",
          "label": "start backend",
          "note": "The backend boots with SPRING_PROFILES_ACTIVE=prod. Missing secrets stop it right here."
        },
        {
          "from": "api",
          "to": "flyway",
          "label": "migrate",
          "note": "Flyway applies any new migration in order. Hibernate then validates that entities match the tables."
        },
        {
          "from": "flyway",
          "to": "mysql",
          "label": "apply V7",
          "note": "Flyway records each version in flyway_schema_history so it never runs twice.",
          "kind": "ok"
        },
        {
          "from": "api",
          "to": "redis",
          "label": "connect",
          "note": "With REDIS_ENABLED=true the cache manager and the rate limit store use Redis; otherwise they fall back to in-memory."
        },
        {
          "from": "prom",
          "to": "api",
          "label": "scrape :8081",
          "note": "Prometheus pulls /actuator/prometheus from the separate management port every 15 seconds.",
          "kind": "ok"
        }
      ]
    }
  ]
};
