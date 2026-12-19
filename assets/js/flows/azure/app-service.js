FLOWS["azure/app-service"] = {
  "title": "Deploy with a slot swap",
  "nodes": [
    {
      "id": "ci",
      "label": "GitHub Actions",
      "sub": "build jar",
      "icon": "🐙",
      "x": 140,
      "y": 260
    },
    {
      "id": "stg",
      "label": "Staging slot",
      "sub": "new version",
      "icon": "🧪",
      "x": 400,
      "y": 120
    },
    {
      "id": "prod",
      "label": "Production slot",
      "sub": "live",
      "icon": "🚀",
      "x": 400,
      "y": 400
    },
    {
      "id": "users",
      "label": "Users",
      "sub": "traffic",
      "icon": "👥",
      "x": 700,
      "y": 400
    },
    {
      "id": "test",
      "label": "Smoke test",
      "sub": "/health",
      "icon": "✅",
      "x": 700,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Release",
      "steps": [
        {
          "from": "ci",
          "to": "stg",
          "label": "az webapp deploy",
          "note": "The new jar goes to staging only.",
          "vars": {
            "Staging": "v1.5"
          }
        },
        {
          "from": "test",
          "to": "stg",
          "label": "health check",
          "note": "Tests hit the staging URL.",
          "kind": "ok",
          "vars": {
            "Health": "200"
          }
        },
        {
          "from": "stg",
          "to": "prod",
          "label": "swap",
          "note": "Azure swaps the slots after warm up.",
          "vars": {
            "Production": "v1.5"
          }
        },
        {
          "from": "users",
          "to": "prod",
          "label": "new version",
          "note": "Users now get the new release with no downtime.",
          "kind": "ok",
          "code": "az webapp deployment slot swap -g rg-demo -n shop-api --slot staging --target-slot production",
          "lang": "bash",
          "vars": {
            "Downtime": "0"
          }
        }
      ]
    }
  ]
};
