FLOWS["docker/multi-stage"] = {
  "title": "Build stage produces the jar; runtime stage keeps only what runs",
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
          "note": "The build stage has every tool needed to compile and test."
        },
        {
          "from": "cache",
          "to": "build",
          "label": "reuse downloaded deps",
          "kind": "ok",
          "note": "BuildKit cache mounts keep ~/.m2 between builds."
        },
        {
          "from": "build",
          "to": "layers",
          "label": "package + extract layers",
          "note": "The fat jar is split into rarely- and often-changing parts."
        },
        {
          "from": "layers",
          "to": "runtime",
          "label": "COPY --from=build",
          "note": "Only the artifacts cross into the slim stage."
        },
        {
          "from": "runtime",
          "to": "final",
          "label": "USER app, ENTRYPOINT",
          "kind": "ok",
          "note": "No JDK, Maven or sources in production: smaller and fewer CVEs."
        },
        {
          "at": "build",
          "label": "discarded",
          "kind": "warn",
          "note": "The build stage isn't part of the final image at all."
        }
      ]
    }
  ]
};
