FLOWS["gradle"] = {
  "title": "Gradle task graph skipping UP-TO-DATE work",
  "nodes": [
    {
      "id": "wr",
      "label": "./gradlew build",
      "sub": "warm daemon",
      "icon": "🐘",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "ch",
      "label": "Build Cache",
      "sub": "input hash",
      "icon": "⚡",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "cp",
      "label": "compileJava",
      "sub": "only changed",
      "icon": "⚙️",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "jar",
      "label": "bootJar",
      "sub": "order.jar",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Incremental build",
      "steps": [
        {
          "from": "wr",
          "to": "ch",
          "label": "hash inputs",
          "note": "Checks hashes of source files and dependencies.",
          "vars": {
            "Cache": "Checking"
          }
        },
        {
          "from": "ch",
          "to": "cp",
          "label": "3 modules SKIP",
          "kind": "ok",
          "note": "Unchanged modules resolve FROM-CACHE in milliseconds.",
          "vars": {
            "Skipped": "3/4"
          }
        },
        {
          "from": "cp",
          "to": "jar",
          "label": "package JAR",
          "kind": "ok",
          "note": "Only the edited module compiles and packages.",
          "vars": {
            "Time": "3.2s"
          }
        }
      ]
    }
  ]
};
