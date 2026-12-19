FLOWS["gradle/groovy-kotlin-dsl"] = {
  "title": "Resolving dependencies from build.gradle.kts",
  "nodes": [
    {
      "id": "bk",
      "label": "build.gradle.kts",
      "sub": "Kotlin DSL",
      "icon": "📄",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 260
    },
    {
      "id": "mc",
      "label": "Maven Central",
      "sub": "JARs + BOM",
      "icon": "🌍",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "lc",
      "label": "~/.gradle/caches",
      "sub": "local cache",
      "icon": "💾",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Resolve deps",
      "steps": [
        {
          "from": "bk",
          "to": "mc",
          "label": "resolve BOM",
          "note": "Downloads Spring Boot starter JARs on first run.",
          "vars": {
            "Cache": "Cold"
          }
        },
        {
          "from": "mc",
          "to": "lc",
          "label": "store locally",
          "kind": "ok",
          "note": "Future builds reuse cached JARs offline.",
          "vars": {
            "Cache": "Warm"
          }
        }
      ]
    }
  ]
};
