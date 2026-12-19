FLOWS["zepto-interview/elevator-pitch"] = {
  "title": "The 2 minute pitch, beat by beat",
  "nodes": [
    {
      "id": "what",
      "label": "What it does",
      "sub": "4 roles",
      "icon": "🛒",
      "x": 120,
      "y": 260
    },
    {
      "id": "how",
      "label": "How it is built",
      "sub": "modular monolith",
      "icon": "🏗️",
      "x": 360,
      "y": 100
    },
    {
      "id": "stock",
      "label": "Hard problem 1",
      "sub": "stock race",
      "icon": "📦",
      "x": 360,
      "y": 260
    },
    {
      "id": "pay",
      "label": "Hard problem 2",
      "sub": "payments",
      "icon": "💳",
      "x": 600,
      "y": 260
    },
    {
      "id": "retry",
      "label": "Hard problem 3",
      "sub": "idempotency",
      "icon": "🔁",
      "x": 600,
      "y": 100
    },
    {
      "id": "sec",
      "label": "Security",
      "sub": "token rotation",
      "icon": "🔑",
      "x": 600,
      "y": 420
    },
    {
      "id": "result",
      "label": "Result",
      "sub": "correct + deployable",
      "icon": "🏁",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Pitch",
      "steps": [
        {
          "from": "what",
          "to": "how",
          "label": "20 seconds",
          "note": "Customers, vendors, admins, riders and what each can do."
        },
        {
          "from": "how",
          "to": "stock",
          "label": "25 seconds",
          "note": "Spring Boot 3.5, Java 21, MySQL, Redis, Docker, CI with Testcontainers."
        },
        {
          "from": "stock",
          "to": "pay",
          "label": "20 seconds",
          "note": "Twelve buyers, five units, row locks in id order, proven by a test."
        },
        {
          "from": "pay",
          "to": "retry",
          "label": "15 seconds",
          "note": "Server-side amount, HMAC signatures, de-duplicated webhooks."
        },
        {
          "from": "retry",
          "to": "sec",
          "label": "15 seconds",
          "note": "Idempotency-Key on orders; 15 minute JWT and rotating refresh tokens."
        },
        {
          "from": "sec",
          "to": "result",
          "label": "10 seconds",
          "note": "Handles real failure cases; one command to deploy.",
          "kind": "ok"
        }
      ]
    }
  ]
};
