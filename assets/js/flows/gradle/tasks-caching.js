FLOWS["gradle/tasks-caching"] = {
  "title": "Multi-project Gradle build with remote cache",
  "nodes": [
    {
      "id": "s",
      "label": "settings.gradle",
      "sub": "20 modules",
      "icon": "📋",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "rc",
      "label": "Remote Cache",
      "sub": "19 FROM-CACHE",
      "icon": "⚡",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "ok",
      "label": "Green CI",
      "sub": "45s total",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "m",
      "label": ":orders",
      "sub": "edited module",
      "icon": "☕",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Cached monorepo",
      "steps": [
        {
          "from": "s",
          "to": "rc",
          "label": "check 20 hashes",
          "note": "19 unchanged modules hit remote cache.",
          "vars": {
            "Cache_Hits": "19/20"
          }
        },
        {
          "from": "m",
          "to": "ok",
          "label": "compile + test",
          "kind": "ok",
          "note": "Only :orders runs; PR turns green in 45s.",
          "vars": {
            "Duration": "45s"
          }
        }
      ]
    }
  ]
};
