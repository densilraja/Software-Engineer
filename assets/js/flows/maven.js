FLOWS["maven"] = {
  "title": "Building order-service: ./mvnw clean verify on a new laptop",
  "nodes": [
    {
      "id": "dev",
      "label": "./mvnw verify",
      "sub": "terminal or CI",
      "icon": "⌨️",
      "w": 160,
      "x": 110,
      "y": 250
    },
    {
      "id": "pom",
      "label": "pom.xml",
      "sub": "GAV, deps, plugins",
      "icon": "📄",
      "x": 360,
      "y": 90
    },
    {
      "id": "m2",
      "label": "~/.m2 cache",
      "sub": "local repository",
      "icon": "🗄️",
      "x": 360,
      "y": 420
    },
    {
      "id": "central",
      "label": "Maven Central",
      "sub": "/ Nexus",
      "icon": "☁️",
      "x": 620,
      "y": 420
    },
    {
      "id": "compile",
      "label": "compile",
      "sub": "javac",
      "icon": "⚙️",
      "x": 620,
      "y": 90
    },
    {
      "id": "test",
      "label": "test",
      "sub": "Surefire + JUnit",
      "icon": "🧪",
      "x": 620,
      "y": 250
    },
    {
      "id": "jar",
      "label": "orders-1.5.0.jar",
      "sub": "target/",
      "icon": "📦",
      "w": 170,
      "x": 880,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Build",
      "steps": [
        {
          "from": "dev",
          "to": "pom",
          "label": "read POM",
          "note": "Maven reads coordinates, dependencies and plugins (plus the parent POM).",
          "vars": {
            "Project": "order-service 1.5.0"
          }
        },
        {
          "from": "pom",
          "to": "m2",
          "label": "resolve dependencies",
          "note": "Look in the local cache first…",
          "vars": {
            "Cached": "12 of 87 jars"
          }
        },
        {
          "from": "central",
          "to": "m2",
          "label": "download missing jars",
          "note": "…download what's missing, including transitive dependencies.",
          "vars": {
            "Downloaded": "75 jars"
          }
        },
        {
          "from": "m2",
          "to": "compile",
          "label": "classpath",
          "note": "Classpath"
        },
        {
          "from": "compile",
          "to": "test",
          "label": "classes → run unit tests",
          "note": "Phases run in order: validate, compile, test…",
          "vars": {
            "Tests": "214 passed"
          }
        },
        {
          "from": "test",
          "to": "jar",
          "label": "package + repackage",
          "kind": "ok",
          "note": "…then package builds the executable JAR.",
          "vars": {
            "Jar": "orders-1.5.0.jar (48 MB)"
          }
        }
      ]
    },
    {
      "name": "Test failure",
      "steps": [
        {
          "from": "compile",
          "to": "test",
          "label": "run tests",
          "note": "Run tests"
        },
        {
          "at": "test",
          "label": "1 test failed",
          "kind": "err",
          "note": "Surefire fails the build at the test phase.",
          "vars": {
            "Failed": "OrderServiceTest.totalIncludesDelivery"
          }
        },
        {
          "at": "jar",
          "label": "no jar produced",
          "kind": "warn",
          "note": "Later phases don't run.",
          "vars": {
            "Jar": "not built"
          }
        }
      ]
    }
  ]
};
