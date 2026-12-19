FLOWS["docker/multi-stage"] = {
  "title": "order-service image: 650 MB build, 210 MB to production",
  "nodes": [
    {
      "id": "src",
      "label": "Source + pom.xml",
      "sub": "",
      "icon": "📁",
      "w": 170,
      "x": 120,
      "y": 250
    },
    {
      "id": "build",
      "label": "Stage: build",
      "sub": "JDK + Maven (700 MB)",
      "icon": "🏗️",
      "w": 200,
      "x": 420,
      "y": 100
    },
    {
      "id": "cache",
      "label": "Cache mount",
      "sub": "~/.m2",
      "icon": "🗃️",
      "w": 150,
      "x": 420,
      "y": 300
    },
    {
      "id": "layers",
      "label": "Extracted layers",
      "sub": "deps · loader · app",
      "icon": "🧱",
      "w": 190,
      "x": 420,
      "y": 450
    },
    {
      "id": "runtime",
      "label": "Stage: runtime",
      "sub": "JRE alpine",
      "icon": "🪶",
      "w": 170,
      "x": 780,
      "y": 250
    },
    {
      "id": "final",
      "label": "Final image",
      "sub": "≈200 MB, non-root",
      "icon": "📦",
      "w": 180,
      "x": 780,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Build",
      "steps": [
        {
          "from": "src",
          "to": "build",
          "label": "COPY pom + src",
          "note": "The build stage has the JDK and Maven.",
          "vars": {
            "Build_stage": "650 MB",
            "Final": "-"
          }
        },
        {
          "from": "cache",
          "to": "build",
          "label": "reuse Maven cache",
          "note": "BuildKit cache mounts keep ~/.m2, so dependencies are not downloaded every time."
        },
        {
          "from": "build",
          "to": "layers",
          "label": "package + extract layers",
          "note": "The jar is split into parts that change rarely and often."
        },
        {
          "from": "layers",
          "to": "runtime",
          "label": "COPY --from=build",
          "note": "Only the built app crosses into the slim JRE stage."
        },
        {
          "from": "runtime",
          "to": "final",
          "label": "USER app, ENTRYPOINT",
          "note": "No JDK, Maven or source code in production.",
          "kind": "ok",
          "vars": {
            "Final": "210 MB"
          }
        },
        {
          "at": "build",
          "label": "thrown away",
          "note": "The build stage is not part of the final image."
        }
      ]
    }
  ]
};
