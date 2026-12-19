FLOWS["nginx"] = {
  "title": "The front door",
  "nodes": [
    {
      "id": "user",
      "label": "Browser",
      "sub": "https://shop",
      "icon": "🧑",
      "x": 120,
      "y": 260
    },
    {
      "id": "nginx",
      "label": "nginx",
      "sub": ":443",
      "icon": "🌐",
      "x": 360,
      "y": 260
    },
    {
      "id": "static",
      "label": "/var/www",
      "sub": "static files",
      "icon": "🗂️",
      "x": 620,
      "y": 100
    },
    {
      "id": "app1",
      "label": "App 1",
      "sub": ":8080",
      "icon": "🍃",
      "x": 620,
      "y": 260
    },
    {
      "id": "app2",
      "label": "App 2",
      "sub": ":8080",
      "icon": "🍃",
      "x": 620,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Static and API",
      "steps": [
        {
          "from": "user",
          "to": "nginx",
          "label": "TLS handshake",
          "note": "nginx holds the certificate and decrypts the request."
        },
        {
          "from": "nginx",
          "to": "static",
          "label": "GET /index.html",
          "note": "Static files are read from disk and returned directly.",
          "kind": "ok"
        },
        {
          "from": "nginx",
          "to": "app1",
          "label": "/api/orders",
          "note": "API calls go to an upstream app."
        },
        {
          "from": "nginx",
          "to": "app2",
          "label": "next request",
          "note": "The next API call goes to the other app (round robin).",
          "kind": "ok",
          "code": "sudo nginx -t && sudo systemctl reload nginx",
          "lang": "bash"
        }
      ]
    }
  ]
};
