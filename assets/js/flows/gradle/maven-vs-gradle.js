FLOWS["gradle/maven-vs-gradle"] = {
  "title": "Maven linear lifecycle vs Gradle task DAG",
  "nodes": [
    {
      "id": "mv",
      "label": "Maven",
      "sub": "fixed phases",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 155
    },
    {
      "id": "ci",
      "label": "CI Output",
      "sub": "tested JAR",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 155
    },
    {
      "id": "gr",
      "label": "Gradle",
      "sub": "cached task DAG",
      "icon": "🐘",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Compare",
      "steps": [
        {
          "from": "mv",
          "to": "ci",
          "label": "compile->test->pkg",
          "note": "Predictable XML lifecycle every Java dev knows.",
          "vars": {
            "Style": "Convention"
          }
        },
        {
          "from": "gr",
          "to": "ci",
          "label": "parallel + cached",
          "kind": "ok",
          "note": "Skips unchanged modules for faster large builds.",
          "vars": {
            "Style": "Incremental"
          }
        }
      ]
    }
  ]
};
