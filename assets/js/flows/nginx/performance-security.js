FLOWS["nginx/performance-security"] = {
  "title": "A bot tries passwords on the food app login",
  "nodes": [
    {
      "id": "bot",
      "label": "Attacker",
      "sub": "many logins",
      "icon": "🤖",
      "x": 120,
      "y": 260
    },
    {
      "id": "nginx",
      "label": "nginx",
      "sub": "limit_req 5r/m",
      "icon": "🌐",
      "x": 380,
      "y": 260
    },
    {
      "id": "app",
      "label": "App",
      "sub": "/auth/login",
      "icon": "🍃",
      "x": 640,
      "y": 260
    },
    {
      "id": "r429",
      "label": "429",
      "sub": "too many",
      "icon": "⛔",
      "x": 380,
      "y": 440
    },
    {
      "id": "cache",
      "label": "proxy_cache",
      "sub": "products",
      "icon": "🗃️",
      "x": 640,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "Rate limit and cache",
      "steps": [
        {
          "from": "bot",
          "to": "nginx",
          "label": "5 tries",
          "note": "The first requests fit the rate plus burst.",
          "vars": {
            "Tries": "5 (allowed)"
          }
        },
        {
          "from": "nginx",
          "to": "app",
          "label": "forwarded",
          "note": "They reach the app normally.",
          "vars": {
            "App_saw": "5"
          }
        },
        {
          "from": "nginx",
          "to": "r429",
          "label": "9th try",
          "note": "Over the limit, nginx answers 429 without touching the app.",
          "kind": "err",
          "vars": {
            "Try_9": "429"
          }
        },
        {
          "from": "nginx",
          "to": "cache",
          "label": "GET /api/products",
          "note": "Product lists come from the nginx cache for 60 seconds.",
          "kind": "ok",
          "code": "for i in $(seq 1 10); do curl -s -o /dev/null -w '%{http_code} ' -X POST http://localhost/api/auth/login; done",
          "lang": "bash",
          "vars": {
            "Menu_list": "cached 60s"
          }
        }
      ]
    }
  ]
};
