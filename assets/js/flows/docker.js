FLOWS["docker"] = {
  "title": "Docker: build, ship and run",
  "nodes": [
    {
      "id": "dockerfile",
      "label": "Dockerfile",
      "sub": "instructions",
      "icon": "📄",
      "x": 110,
      "y": 100
    },
    {
      "id": "cli",
      "label": "docker CLI",
      "sub": "client",
      "icon": "⌨️",
      "x": 110,
      "y": 290
    },
    {
      "id": "daemon",
      "label": "dockerd",
      "sub": "Docker engine",
      "icon": "🐳",
      "x": 360,
      "y": 290
    },
    {
      "id": "image",
      "label": "Image",
      "sub": "read-only layers",
      "icon": "🧅",
      "x": 360,
      "y": 100
    },
    {
      "id": "registry",
      "label": "Registry",
      "sub": "Docker Hub / ECR",
      "icon": "📦",
      "x": 640,
      "y": 100,
      "w": 165
    },
    {
      "id": "containerd",
      "label": "containerd + runc",
      "sub": "runtime",
      "icon": "⚙️",
      "w": 175,
      "x": 640,
      "y": 290
    },
    {
      "id": "c1",
      "label": "Container: api",
      "sub": "namespaces · cgroups",
      "icon": "📦",
      "w": 170,
      "x": 880,
      "y": 220
    },
    {
      "id": "c2",
      "label": "Container: db",
      "sub": "volume mounted",
      "icon": "🗄️",
      "w": 170,
      "x": 880,
      "y": 400
    },
    {
      "id": "volume",
      "label": "Volume",
      "sub": "persistent data",
      "icon": "💾",
      "x": 640,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Build & push",
      "steps": [
        {
          "from": "cli",
          "to": "daemon",
          "label": "docker build -t api:1.0 .",
          "note": "The CLI sends the build context (minus .dockerignore) to the daemon over a REST API."
        },
        {
          "from": "dockerfile",
          "to": "daemon",
          "label": "FROM eclipse-temurin:21-jre",
          "note": "Each instruction (FROM, COPY, RUN) creates a layer."
        },
        {
          "from": "daemon",
          "to": "image",
          "label": "layers + manifest",
          "note": "Multi-stage builds compile in a big JDK image and copy only the jar into a slim JRE image."
        },
        {
          "from": "cli",
          "to": "registry",
          "label": "docker push",
          "note": "Only layers the registry doesn't have yet are uploaded (content-addressed by SHA256)."
        }
      ]
    },
    {
      "name": "Run",
      "steps": [
        {
          "from": "cli",
          "to": "daemon",
          "label": "docker run -p 8080:8080 api:1.0",
          "note": "Ask the engine to start a container."
        },
        {
          "from": "registry",
          "to": "daemon",
          "label": "pull missing layers",
          "note": "If the image isn't local it's pulled first."
        },
        {
          "from": "daemon",
          "to": "containerd",
          "label": "create",
          "note": "Dockerd delegates to containerd, which uses runc (OCI runtime) to actually start the process."
        },
        {
          "from": "containerd",
          "to": "c1",
          "label": "start process",
          "note": "A container is just a Linux process isolated with namespaces (pid, net, mnt, uts) and limited with cgroups (CPU, memory)."
        },
        {
          "from": "containerd",
          "to": "c2",
          "label": "start postgres",
          "note": "A second container on the same user-defined bridge network."
        },
        {
          "from": "volume",
          "to": "c2",
          "label": "mount /var/lib/postgresql",
          "note": "The container's writable layer disappears with the container."
        },
        {
          "from": "c1",
          "to": "c2",
          "label": "jdbc:postgresql://db:5432",
          "note": "Containers on the same network reach each other by name via Docker's embedded DNS."
        }
      ]
    }
  ]
};
