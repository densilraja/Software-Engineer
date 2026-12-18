FLOWS["maven/commands"] = {
  "title": "Which command stops where: compile, test, package, install, deploy, run",
  "nodes": [
    {
      "id": "cli",
      "label": "./mvnw …",
      "icon": "⌨️",
      "x": 110,
      "y": 250
    },
    {
      "id": "classes",
      "label": "target/classes",
      "sub": "compile",
      "icon": "⚙️",
      "x": 400,
      "y": 70
    },
    {
      "id": "tests",
      "label": "test reports",
      "sub": "test / -Dtest",
      "icon": "🧪",
      "x": 400,
      "y": 190
    },
    {
      "id": "jar",
      "label": "target/*.jar",
      "sub": "package -DskipTests",
      "icon": "📦",
      "x": 400,
      "y": 310
    },
    {
      "id": "m2",
      "label": "~/.m2",
      "sub": "install",
      "icon": "🗄️",
      "x": 400,
      "y": 440
    },
    {
      "id": "remote",
      "label": "Remote repo",
      "sub": "deploy",
      "icon": "☁️",
      "x": 760,
      "y": 440
    },
    {
      "id": "app",
      "label": "Running app",
      "sub": "spring-boot:run",
      "icon": "🍃",
      "x": 760,
      "y": 190
    },
    {
      "id": "tree",
      "label": "dependency:tree",
      "sub": "debug deps",
      "icon": "🌳",
      "x": 760,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "Commands",
      "steps": [
        {
          "from": "cli",
          "to": "classes",
          "label": "compile",
          "note": "Fast check that code compiles."
        },
        {
          "from": "cli",
          "to": "tests",
          "label": "test -Dtest=OrderServiceTest#placesOrder",
          "note": "Run one test method."
        },
        {
          "from": "cli",
          "to": "jar",
          "label": "clean package -DskipTests",
          "note": "Build the jar quickly (tests compiled, not run)."
        },
        {
          "from": "cli",
          "to": "app",
          "label": "spring-boot:run -Dspring-boot.run.profiles=dev",
          "kind": "ok",
          "note": "Start the app from source."
        },
        {
          "from": "cli",
          "to": "m2",
          "label": "install",
          "note": "Make it available to other local projects."
        },
        {
          "from": "m2",
          "to": "remote",
          "label": "deploy",
          "note": "Publish for everyone."
        },
        {
          "from": "cli",
          "to": "tree",
          "label": "dependency:tree -Dincludes=…",
          "kind": "ok",
          "note": "Find who pulls in a library."
        }
      ]
    }
  ]
};
