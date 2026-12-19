FLOWS["docker"] = {
  "title": "Shipping the food app's order-service as a Docker image",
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
      "name": "Build and push",
      "steps": [
        {
          "from": "cli",
          "to": "daemon",
          "label": "docker build -t order-service:1.4 .",
          "note": "The team packages order-service. The CLI sends the project folder (minus .dockerignore) to the Docker engine.",
          "vars": {
            "Image": "order-service:1.4",
            "Size": "-",
            "Pushed": "no"
          }
        },
        {
          "from": "dockerfile",
          "to": "daemon",
          "label": "FROM eclipse-temurin:21-jre",
          "note": "Each instruction adds a layer: base JRE, the app user, then the jar."
        },
        {
          "from": "daemon",
          "to": "image",
          "label": "layers + manifest",
          "note": "A multi stage build compiles in a big JDK image and keeps only the jar and JRE.",
          "vars": {
            "Size": "210 MB"
          }
        },
        {
          "from": "cli",
          "to": "registry",
          "label": "docker push",
          "note": "Only layers the registry does not have are uploaded, so the push takes seconds.",
          "kind": "ok",
          "vars": {
            "Pushed": "yes"
          }
        }
      ]
    },
    {
      "name": "Run on a server",
      "steps": [
        {
          "from": "cli",
          "to": "daemon",
          "label": "docker run -p 8080:8080 order-service:1.4",
          "note": "On the production server.",
          "vars": {
            "Containers": "0"
          }
        },
        {
          "from": "registry",
          "to": "daemon",
          "label": "pull missing layers",
          "note": "The server already had the JRE layer from v1.3, so only the new jar layer is downloaded."
        },
        {
          "from": "daemon",
          "to": "containerd",
          "label": "create",
          "note": "dockerd hands over to containerd and runc."
        },
        {
          "from": "containerd",
          "to": "c1",
          "label": "start order-service",
          "note": "Just a Linux process, isolated with namespaces and limited with cgroups. Starts in about 3 seconds.",
          "vars": {
            "Containers": "1"
          }
        },
        {
          "from": "containerd",
          "to": "c2",
          "label": "start MySQL",
          "note": "A second container on the same network.",
          "vars": {
            "Containers": "2"
          }
        },
        {
          "from": "volume",
          "to": "c2",
          "label": "mount /var/lib/mysql",
          "note": "Order data lives on a volume, so it survives container replacement."
        },
        {
          "from": "c1",
          "to": "c2",
          "label": "jdbc:mysql://db:3306",
          "note": "order-service finds the database by name. Ravi's order is saved.",
          "kind": "ok"
        }
      ]
    }
  ]
};
