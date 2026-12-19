FLOWS["docker/dockerfile"] = {
  "title": "Building order-service and stopping it gracefully",
  "nodes": [
    {
      "id": "ctx",
      "label": "Build context",
      "sub": "filtered by .dockerignore",
      "icon": "📁",
      "w": 210,
      "x": 130,
      "y": 100
    },
    {
      "id": "df",
      "label": "Dockerfile",
      "sub": "instructions",
      "icon": "📜",
      "x": 130,
      "y": 300
    },
    {
      "id": "bk",
      "label": "BuildKit",
      "sub": "executes steps",
      "icon": "🏗️",
      "x": 420,
      "y": 200
    },
    {
      "id": "img",
      "label": "Image orders:1.4.2",
      "sub": "layers + config",
      "icon": "📦",
      "w": 190,
      "x": 700,
      "y": 200
    },
    {
      "id": "ctr",
      "label": "Container",
      "sub": "java as PID 1 (user app)",
      "icon": "🟢",
      "w": 210,
      "x": 700,
      "y": 420
    },
    {
      "id": "stop",
      "label": "docker stop",
      "sub": "SIGTERM",
      "icon": "🛑",
      "x": 420,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Build and run",
      "steps": [
        {
          "from": "ctx",
          "to": "bk",
          "label": "send context (jar only, no .git)",
          "note": ".dockerignore keeps it small and keeps secrets out.",
          "vars": {
            "Layers": "0",
            "User": "-"
          }
        },
        {
          "from": "df",
          "to": "bk",
          "label": "FROM, RUN adduser, COPY, USER, ENTRYPOINT",
          "note": "Each step that changes files becomes a layer.",
          "vars": {
            "Layers": "4"
          }
        },
        {
          "from": "bk",
          "to": "img",
          "label": "image + metadata",
          "note": "Entrypoint, user and port are saved in the image config."
        },
        {
          "from": "img",
          "to": "ctr",
          "label": "docker run -p 8080:8080",
          "note": "It runs as user app, not root.",
          "kind": "ok",
          "vars": {
            "User": "app (uid 10001)"
          }
        }
      ]
    },
    {
      "name": "Graceful stop during a deploy",
      "steps": [
        {
          "from": "stop",
          "to": "ctr",
          "label": "SIGTERM to PID 1",
          "note": "Exec form ENTRYPOINT means java gets the signal directly.",
          "vars": {
            "In_flight_orders": "12"
          }
        },
        {
          "at": "ctr",
          "label": "finish in-flight orders",
          "note": "Spring's graceful shutdown completes the 12 orders being placed.",
          "kind": "ok",
          "vars": {
            "In_flight_orders": "0"
          }
        },
        {
          "at": "stop",
          "label": "shell form? killed after 10 s",
          "note": "With shell form the shell is PID 1 and may not pass the signal on, so Docker kills it and those orders fail.",
          "kind": "err"
        }
      ]
    }
  ]
};
