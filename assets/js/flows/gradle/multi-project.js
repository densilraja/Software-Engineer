FLOWS["gradle/multi-project"] = {
  "title": "./gradlew :order-service:build in a 3-module repo",
  "nodes": [
    {
      "id": "set",
      "label": "settings.gradle.kts",
      "sub": "3 modules",
      "icon": "⚙️",
      "x": 120,
      "y": 260
    },
    {
      "id": "conv",
      "label": "build-logic",
      "sub": "conventions",
      "icon": "📏",
      "x": 360,
      "y": 120
    },
    {
      "id": "common",
      "label": ":common",
      "sub": "DTOs",
      "icon": "📦",
      "x": 360,
      "y": 420
    },
    {
      "id": "order",
      "label": ":order-service",
      "sub": "app",
      "icon": "🧾",
      "x": 620,
      "y": 260
    },
    {
      "id": "out",
      "label": "order-service.jar",
      "sub": "bootJar",
      "icon": "✅",
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Build",
      "steps": [
        {
          "from": "set",
          "to": "conv",
          "label": "includeBuild",
          "note": "Convention plugin compiled once, then cached.",
          "vars": {
            "Java": "21 for all modules"
          }
        },
        {
          "from": "set",
          "to": "common",
          "label": "include",
          "note": ":order-service depends on :common."
        },
        {
          "from": "common",
          "to": "order",
          "label": "build :common first",
          "note": "Its jar goes on order-service's classpath.",
          "vars": {
            "Built": ":common"
          }
        },
        {
          "from": "conv",
          "to": "order",
          "label": "apply conventions",
          "note": "Same test and coverage setup as every module.",
          "vars": {
            "Tests": "JUnit 5 + JaCoCo"
          }
        },
        {
          "from": "order",
          "to": "out",
          "label": "build",
          "note": "Only changed tasks run on the next build.",
          "kind": "ok",
          "vars": {
            "Up_to_date": "9 of 12 tasks"
          },
          "code": "include(\"common\", \"order-service\", \"payment-service\")\nplugins { id(\"shop.java-conventions\") }\ndependencies { implementation(project(\":common\")) }",
          "lang": "kotlin"
        }
      ]
    }
  ]
};
