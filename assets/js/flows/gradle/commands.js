FLOWS["gradle/commands"] = {
  "title": "Daily Gradle loop",
  "nodes": [
    {
      "id": "dev",
      "label": "Developer",
      "sub": "./gradlew",
      "icon": "👩‍💻",
      "x": 120,
      "y": 260
    },
    {
      "id": "test",
      "label": ":order-service:test",
      "sub": "one class",
      "icon": "🧪",
      "x": 380,
      "y": 120
    },
    {
      "id": "run",
      "label": "bootRun",
      "sub": "dev profile",
      "icon": "▶️",
      "x": 380,
      "y": 420
    },
    {
      "id": "build",
      "label": "build",
      "sub": "all modules",
      "icon": "🏗️",
      "x": 640,
      "y": 260
    },
    {
      "id": "scan",
      "label": "--scan",
      "sub": "slow tasks",
      "icon": "🔍",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Work",
      "steps": [
        {
          "from": "dev",
          "to": "test",
          "label": "--tests OrderServiceTest",
          "note": "Only one test class runs.",
          "vars": {
            "Tests": "12 passed in 6 s"
          }
        },
        {
          "from": "dev",
          "to": "run",
          "label": "bootRun --args",
          "note": "App starts on 8080 with the dev profile.",
          "vars": {
            "App": "running"
          }
        },
        {
          "from": "dev",
          "to": "build",
          "label": "build",
          "note": "Incremental: most tasks are UP-TO-DATE.",
          "vars": {
            "Up_to_date": "31 of 40"
          }
        },
        {
          "from": "build",
          "to": "scan",
          "label": "--scan",
          "note": "Shows the 2 slowest tasks.",
          "kind": "ok",
          "vars": {
            "Slowest": ":order-service:test 48 s"
          },
          "code": "./gradlew :order-service:test --tests \"*OrderServiceTest\"\n./gradlew :order-service:bootRun --args='--spring.profiles.active=dev'\n./gradlew build --scan",
          "lang": "bash"
        }
      ]
    }
  ]
};
