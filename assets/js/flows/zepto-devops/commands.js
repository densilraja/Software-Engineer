FLOWS["zepto-devops/commands"] = {
  "title": "A typical local session",
  "nodes": [
    {
      "id": "dev",
      "label": "Developer",
      "sub": "terminal",
      "icon": "🧑‍💻",
      "x": 100,
      "y": 260
    },
    {
      "id": "compose",
      "label": "docker compose",
      "sub": "up -d",
      "icon": "🐳",
      "x": 360,
      "y": 100
    },
    {
      "id": "mvn",
      "label": "mvnw",
      "sub": "spring-boot:run",
      "icon": "☕",
      "x": 360,
      "y": 260
    },
    {
      "id": "npm",
      "label": "npm",
      "sub": "run dev",
      "icon": "⚛️",
      "x": 360,
      "y": 420
    },
    {
      "id": "app",
      "label": "App",
      "sub": ":5173 -> :8080",
      "icon": "🛒",
      "x": 660,
      "y": 260
    },
    {
      "id": "mailpit",
      "label": "Mailpit",
      "sub": ":8025",
      "icon": "✉️",
      "x": 660,
      "y": 100
    },
    {
      "id": "tests",
      "label": "mvnw verify",
      "sub": "before push",
      "icon": "✅",
      "x": 660,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Daily loop",
      "steps": [
        {
          "from": "dev",
          "to": "compose",
          "label": "up -d mysql redis mailpit",
          "note": "Infrastructure in containers."
        },
        {
          "from": "dev",
          "to": "mvn",
          "label": "spring-boot:run (dev)",
          "note": "Backend from the IDE or terminal with the dev profile and seed data."
        },
        {
          "from": "dev",
          "to": "npm",
          "label": "npm run dev",
          "note": "Vite dev server with hot reload, proxying /api to 8080."
        },
        {
          "from": "npm",
          "to": "app",
          "label": "open :5173",
          "note": "Try the change in the browser."
        },
        {
          "from": "app",
          "to": "mailpit",
          "label": "check OTP email",
          "note": "Emails show up in Mailpit."
        },
        {
          "from": "dev",
          "to": "tests",
          "label": "./mvnw verify",
          "note": "Run the full gates before pushing.",
          "kind": "ok"
        }
      ]
    }
  ]
};
