FLOWS["zepto-devops/dockerfiles"] = {
  "title": "Building the backend image",
  "nodes": [
    {
      "id": "pom",
      "label": "pom.xml",
      "sub": "deps",
      "icon": "📄",
      "x": 100,
      "y": 120
    },
    {
      "id": "src",
      "label": "src/",
      "sub": "code",
      "icon": "💻",
      "x": 100,
      "y": 400
    },
    {
      "id": "jdk",
      "label": "JDK stage",
      "sub": "mvnw package",
      "icon": "🔨",
      "x": 340,
      "y": 260
    },
    {
      "id": "layers",
      "label": "Extract layers",
      "sub": "deps / app",
      "icon": "🧅",
      "x": 580,
      "y": 260
    },
    {
      "id": "jre",
      "label": "JRE stage",
      "sub": "uid 10001",
      "icon": "🐳",
      "x": 820,
      "y": 260
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "GHCR",
      "icon": "📦",
      "x": 820,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Fresh build",
      "steps": [
        {
          "from": "pom",
          "to": "jdk",
          "label": "dependency:resolve",
          "note": "Downloads dependencies into a cached layer."
        },
        {
          "from": "src",
          "to": "jdk",
          "label": "package",
          "note": "Compiles and builds the jar; tests skipped here because CI ran them."
        },
        {
          "from": "jdk",
          "to": "layers",
          "label": "jarmode=tools extract",
          "note": "The jar is split into dependencies, loader, snapshot dependencies and application."
        },
        {
          "from": "layers",
          "to": "jre",
          "label": "COPY 4 layers",
          "note": "Only the runtime pieces reach the small JRE image, owned by a non-root user.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Code-only change",
      "steps": [
        {
          "from": "src",
          "to": "jdk",
          "label": "package",
          "note": "Only Java code changed, so the dependency layer is reused from cache."
        },
        {
          "from": "jre",
          "to": "reg",
          "label": "push",
          "note": "Only the small application layer is new; the big dependency layer already exists in the registry.",
          "kind": "ok"
        }
      ]
    }
  ]
};
