FLOWS["docker/dockerfile"] = {
  "title": "docker build reading the Dockerfile, then docker run with signals",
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
      "name": "Build & run",
      "steps": [
        {
          "from": "ctx",
          "to": "bk",
          "label": "send context (jar only, no .git)",
          "note": ".dockerignore keeps it small and free of secrets."
        },
        {
          "from": "df",
          "to": "bk",
          "label": "FROM, RUN adduser, COPY, USER, ENTRYPOINT",
          "note": "Each filesystem-changing instruction becomes a layer."
        },
        {
          "from": "bk",
          "to": "img",
          "label": "image + metadata",
          "kind": "ok",
          "note": "Entrypoint, user, exposed port, env and healthcheck are config, not layers."
        },
        {
          "from": "img",
          "to": "ctr",
          "label": "docker run -p 8080:8080",
          "kind": "ok",
          "note": "Runs as non-root user app."
        }
      ]
    },
    {
      "name": "Graceful stop",
      "steps": [
        {
          "from": "stop",
          "to": "ctr",
          "label": "SIGTERM to PID 1",
          "note": "Exec-form ENTRYPOINT means java receives the signal directly."
        },
        {
          "at": "ctr",
          "label": "finish in-flight requests",
          "kind": "ok",
          "note": "Spring's graceful shutdown completes active requests."
        },
        {
          "at": "stop",
          "label": "shell form? signal lost → SIGKILL after 10 s",
          "kind": "err",
          "note": "With ENTRYPOINT java -jar app.jar the shell is PID 1 and may not forward SIGTERM."
        }
      ]
    }
  ]
};
