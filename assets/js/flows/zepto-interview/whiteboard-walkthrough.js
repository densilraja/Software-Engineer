FLOWS["zepto-interview/whiteboard-walkthrough"] = {
  "title": "Drawing it in six steps",
  "nodes": [
    {
      "id": "users",
      "label": "1. Users",
      "sub": "4 roles",
      "icon": "👥",
      "x": 100,
      "y": 260
    },
    {
      "id": "spa",
      "label": "2. SPA + nginx",
      "sub": "one origin",
      "icon": "🌐",
      "x": 300,
      "y": 260
    },
    {
      "id": "api",
      "label": "3. Spring Boot",
      "sub": "modules",
      "icon": "🍃",
      "x": 520,
      "y": 260
    },
    {
      "id": "db",
      "label": "4. MySQL + Redis",
      "sub": "truth + speed",
      "icon": "🗄️",
      "x": 760,
      "y": 120
    },
    {
      "id": "ext",
      "label": "5. Razorpay, SMTP, S3",
      "sub": "external",
      "icon": "🔌",
      "x": 760,
      "y": 400
    },
    {
      "id": "ops",
      "label": "6. Docker, CI, Grafana",
      "sub": "operations",
      "icon": "🐳",
      "x": 520,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Whiteboard order",
      "steps": [
        {
          "from": "users",
          "to": "spa",
          "label": "draw users and entry",
          "note": "Everyone uses one React app served by nginx."
        },
        {
          "from": "spa",
          "to": "api",
          "label": "proxy /api",
          "note": "Same origin: strict refresh cookie works, no CORS in prod."
        },
        {
          "from": "api",
          "to": "db",
          "label": "transactions + cache",
          "note": "MySQL for money and stock, Redis for cache and shared limits."
        },
        {
          "from": "api",
          "to": "ext",
          "label": "integrations",
          "note": "Payments with signed webhooks, emails after commit, images on S3."
        },
        {
          "from": "ops",
          "to": "api",
          "label": "wrap it",
          "note": "Compose, health checks, CI gates, metrics and trace ids.",
          "kind": "ok"
        }
      ]
    }
  ]
};
