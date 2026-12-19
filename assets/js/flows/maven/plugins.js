FLOWS["maven/plugins"] = {
  "title": "Plugins bound to phases do the real work",
  "nodes": [
    {
      "id": "phases",
      "label": "Lifecycle phases",
      "sub": "compile → … → verify",
      "icon": "🔁",
      "w": 190,
      "x": 130,
      "y": 250
    },
    {
      "id": "comp",
      "label": "compiler",
      "sub": "release 21 + Lombok",
      "icon": "⚙️",
      "x": 460,
      "y": 70
    },
    {
      "id": "sure",
      "label": "surefire",
      "sub": "*Test",
      "icon": "🧪",
      "x": 460,
      "y": 190
    },
    {
      "id": "boot",
      "label": "spring-boot",
      "sub": "repackage → fat jar",
      "icon": "🍃",
      "w": 170,
      "x": 460,
      "y": 310
    },
    {
      "id": "fail",
      "label": "failsafe + jacoco",
      "sub": "*IT, coverage ≥ 80%",
      "icon": "🔍",
      "w": 190,
      "x": 460,
      "y": 440
    },
    {
      "id": "out",
      "label": "Result",
      "sub": "tested executable jar",
      "icon": "✅",
      "w": 170,
      "x": 840,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "verify",
      "steps": [
        {
          "from": "phases",
          "to": "comp",
          "label": "compile",
          "note": "Maven-compiler-plugin compiles with annotation processors.",
          "vars": {
            "Compiled": "order-service classes"
          }
        },
        {
          "from": "phases",
          "to": "sure",
          "label": "test",
          "note": "Unit tests run; a failure stops the build.",
          "vars": {
            "Unit_tests": "214 passed"
          }
        },
        {
          "from": "phases",
          "to": "boot",
          "label": "package",
          "note": "Spring-boot-maven-plugin repackages into an executable JAR.",
          "vars": {
            "Jar": "executable"
          }
        },
        {
          "from": "phases",
          "to": "fail",
          "label": "integration-test, verify",
          "note": "Integration tests run against the packaged app; JaCoCo enforces coverage.",
          "vars": {
            "IT": "12 passed",
            "Coverage": "82%"
          }
        },
        {
          "from": "fail",
          "to": "out",
          "label": "all gates passed",
          "kind": "ok",
          "note": "All gates passed",
          "vars": {
            "Build": "SUCCESS"
          }
        }
      ]
    }
  ]
};
