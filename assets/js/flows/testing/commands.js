FLOWS["testing/commands"] = {
  "title": "Maven Surefire vs Failsafe",
  "nodes": [
    {
      "id": "c",
      "label": "test-compile",
      "sub": "javac tests",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "sf",
      "label": "Surefire",
      "sub": "*Test.java",
      "icon": "🧪",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "fs",
      "label": "Failsafe",
      "sub": "*IT.java",
      "icon": "🐳",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "v",
      "label": "verify",
      "sub": "fail if any err",
      "icon": "✅",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "mvn verify",
      "steps": [
        {
          "from": "c",
          "to": "sf",
          "label": "unit phase",
          "note": "Surefire runs fast unit tests and stops immediately on failure.",
          "vars": {
            "Unit_tests": "240 passed"
          }
        },
        {
          "from": "sf",
          "to": "fs",
          "label": "integration phase",
          "note": "Failsafe runs *IT tests against packaged artifacts/containers.",
          "vars": {
            "Integration": "31 passed"
          }
        },
        {
          "from": "fs",
          "to": "v",
          "label": "check summary",
          "kind": "ok",
          "note": "Verify fails the build only after post-integration cleanup finishes.",
          "vars": {
            "Build": "SUCCESS"
          }
        }
      ]
    }
  ]
};
