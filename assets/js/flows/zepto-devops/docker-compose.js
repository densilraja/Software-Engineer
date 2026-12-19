FLOWS["zepto-devops/docker-compose"] = {
  "title": "docker compose up",
  "nodes": [
    {
      "id": "env",
      "label": ".env",
      "sub": "secrets",
      "icon": "🔑",
      "x": 100,
      "y": 260
    },
    {
      "id": "mysql",
      "label": "mysql",
      "sub": "healthcheck",
      "icon": "🗄️",
      "x": 330,
      "y": 100
    },
    {
      "id": "redis",
      "label": "redis",
      "sub": "redis-cli ping",
      "icon": "⚡",
      "x": 330,
      "y": 260
    },
    {
      "id": "mail",
      "label": "mailpit",
      "sub": ":8025",
      "icon": "✉️",
      "x": 330,
      "y": 420
    },
    {
      "id": "backend",
      "label": "backend",
      "sub": "prod profile",
      "icon": "🍃",
      "x": 600,
      "y": 260
    },
    {
      "id": "frontend",
      "label": "frontend",
      "sub": "nginx :3000",
      "icon": "🌐",
      "x": 860,
      "y": 260
    },
    {
      "id": "prom",
      "label": "prometheus",
      "sub": "profile only",
      "icon": "📈",
      "x": 860,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Startup order",
      "steps": [
        {
          "from": "env",
          "to": "mysql",
          "label": "DB_USERNAME, passwords",
          "note": "Missing variables stop Compose with the message from ${VAR:?...}."
        },
        {
          "at": "mysql",
          "label": "healthy",
          "note": "mysqladmin ping succeeds after the database initialises.",
          "kind": "ok"
        },
        {
          "at": "redis",
          "label": "healthy",
          "note": "redis-cli ping returns PONG.",
          "kind": "ok"
        },
        {
          "from": "mysql",
          "to": "backend",
          "label": "service_healthy",
          "note": "Only now does the backend start; Flyway migrates on boot."
        },
        {
          "from": "redis",
          "to": "backend",
          "label": "REDIS_ENABLED=true",
          "note": "Cache and rate limits use Redis."
        },
        {
          "from": "mail",
          "to": "backend",
          "label": "SMTP mailpit:1025",
          "note": "Emails are caught locally."
        },
        {
          "from": "backend",
          "to": "frontend",
          "label": "backend healthy",
          "note": "The liveness probe passes, so nginx starts and proxies /api to backend:8080.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "With monitoring",
      "steps": [
        {
          "from": "prom",
          "to": "backend",
          "label": "scrape backend:8081",
          "note": "docker compose --profile monitoring up adds Prometheus and Grafana."
        }
      ]
    }
  ]
};
