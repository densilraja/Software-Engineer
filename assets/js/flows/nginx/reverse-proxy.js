FLOWS["nginx/reverse-proxy"] = {
  "title": "Proxying an API call",
  "nodes": [
    {
      "id": "user",
      "label": "Client",
      "sub": "49.x.x.x",
      "icon": "🧑",
      "x": 120,
      "y": 260
    },
    {
      "id": "nginx",
      "label": "nginx",
      "sub": "/api/",
      "icon": "🌐",
      "x": 380,
      "y": 260
    },
    {
      "id": "app",
      "label": "Spring Boot",
      "sub": "127.0.0.1:8080",
      "icon": "🍃",
      "x": 640,
      "y": 260
    },
    {
      "id": "log",
      "label": "App log",
      "sub": "client IP",
      "icon": "📜",
      "x": 880,
      "y": 260
    },
    {
      "id": "err",
      "label": "502",
      "sub": "app down",
      "icon": "⛔",
      "x": 640,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Forward with headers",
      "steps": [
        {
          "from": "user",
          "to": "nginx",
          "label": "GET /api/orders",
          "note": "The client only knows nginx.",
          "vars": {
            "Request": "GET /api/orders (Ravi)"
          }
        },
        {
          "from": "nginx",
          "to": "app",
          "label": "proxy_pass + X-Forwarded-For",
          "note": "nginx forwards and adds the real client IP and scheme.",
          "vars": {
            "X-Forwarded-For": "Ravi's IP"
          }
        },
        {
          "from": "app",
          "to": "log",
          "label": "real IP logged",
          "note": "The app reads the headers, so logs and rate limits use the real client.",
          "kind": "ok",
          "vars": {
            "Log": "real client IP"
          }
        },
        {
          "from": "nginx",
          "to": "err",
          "label": "app stopped",
          "note": "If nothing listens on 8080, nginx returns 502.",
          "kind": "err",
          "code": "curl -i http://localhost/api/health",
          "lang": "bash",
          "vars": {
            "App_down": "502"
          }
        }
      ]
    }
  ]
};
