FLOWS["zepto-devops/nginx-proxy"] = {
  "title": "Three requests through nginx",
  "nodes": [
    {
      "id": "browser",
      "label": "Browser",
      "sub": "localhost:3000",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "nginx",
      "label": "nginx",
      "sub": ":8080 in container",
      "icon": "🌐",
      "x": 380,
      "y": 260
    },
    {
      "id": "html",
      "label": "/usr/share/nginx/html",
      "sub": "dist",
      "icon": "📁",
      "x": 680,
      "y": 100
    },
    {
      "id": "api",
      "label": "backend:8080",
      "sub": "Spring Boot",
      "icon": "🍃",
      "x": 680,
      "y": 260
    },
    {
      "id": "up",
      "label": "/uploads",
      "sub": "images",
      "icon": "🖼️",
      "x": 680,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Page load",
      "steps": [
        {
          "from": "browser",
          "to": "nginx",
          "label": "GET /orders/42",
          "note": "A deep link from an email."
        },
        {
          "from": "nginx",
          "to": "html",
          "label": "try_files -> index.html",
          "note": "No file /orders/42 exists, so index.html is served and React Router shows the page.",
          "kind": "ok"
        },
        {
          "from": "nginx",
          "to": "html",
          "label": "GET /assets/index-a1b2.js",
          "note": "Hashed file, cached for a year by the browser."
        }
      ]
    },
    {
      "name": "API call",
      "steps": [
        {
          "from": "browser",
          "to": "nginx",
          "label": "POST /api/v1/auth/refresh",
          "note": "Same origin, so the strict refresh cookie is attached."
        },
        {
          "from": "nginx",
          "to": "api",
          "label": "proxy + X-Forwarded-For",
          "note": "The backend sees the real client IP and https scheme.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Image",
      "steps": [
        {
          "from": "browser",
          "to": "nginx",
          "label": "GET /uploads/p/42/ab12.webp",
          "note": "A product image."
        },
        {
          "from": "nginx",
          "to": "up",
          "label": "proxy, expires 7d",
          "note": "Served by the backend once, then cached by the browser for a week.",
          "kind": "ok"
        }
      ]
    }
  ]
};
