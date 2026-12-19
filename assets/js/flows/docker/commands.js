FLOWS["docker/commands"] = {
  "title": "Hands-on: build, run and debug order-service",
  "nodes": [
    {
      "id": "cli",
      "label": "docker CLI",
      "sub": "your terminal",
      "icon": "⌨️",
      "x": 110,
      "y": 250
    },
    {
      "id": "daemon",
      "label": "dockerd",
      "sub": "Docker Engine",
      "icon": "🐳",
      "x": 360,
      "y": 250
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "Docker Hub / GHCR / ECR",
      "icon": "☁️",
      "w": 190,
      "x": 360,
      "y": 70
    },
    {
      "id": "img",
      "label": "Image",
      "sub": "orders:1.4.2",
      "icon": "📦",
      "x": 640,
      "y": 90
    },
    {
      "id": "ctr",
      "label": "Container",
      "sub": "orders",
      "icon": "🟢",
      "x": 640,
      "y": 260
    },
    {
      "id": "net",
      "label": "Network",
      "sub": "shop",
      "icon": "🔀",
      "x": 880,
      "y": 180
    },
    {
      "id": "vol",
      "label": "Volume",
      "sub": "pgdata",
      "icon": "💾",
      "x": 880,
      "y": 360
    },
    {
      "id": "logs",
      "label": "Logs / shell",
      "sub": "stdout, exec",
      "icon": "📜",
      "x": 640,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Build and ship",
      "steps": [
        {
          "from": "cli",
          "to": "daemon",
          "label": "docker build -t order-service:1.4.2 .",
          "note": "Build from the Dockerfile.",
          "vars": {
            "Image": "order-service:1.4.2",
            "Running": "no"
          }
        },
        {
          "from": "daemon",
          "to": "img",
          "label": "layers created",
          "note": "Stored locally."
        },
        {
          "from": "cli",
          "to": "img",
          "label": "docker tag ... ghcr.io/foodapp/order-service:1.4.2",
          "note": "Same image, registry name added."
        },
        {
          "from": "img",
          "to": "reg",
          "label": "docker push",
          "note": "Now any server can pull it.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Run and debug",
      "steps": [
        {
          "from": "cli",
          "to": "net",
          "label": "docker network create foodapp",
          "note": "A private network for the app and its database."
        },
        {
          "from": "cli",
          "to": "vol",
          "label": "docker volume create mysqldata",
          "note": "Where order data will live."
        },
        {
          "from": "cli",
          "to": "ctr",
          "label": "docker run -d -p 8080:8080 --network foodapp",
          "note": "Start order-service.",
          "vars": {
            "Running": "yes"
          },
          "code": "docker run -d --name orders -p 8080:8080 \\\n  --network shop -v pgdata:/data orders:1.4.2"
        },
        {
          "from": "ctr",
          "to": "net",
          "label": "joined network",
          "note": "It can reach \"db\" by name."
        },
        {
          "from": "ctr",
          "to": "vol",
          "label": "mounted volume",
          "note": "Data persists."
        },
        {
          "from": "cli",
          "to": "logs",
          "label": "docker logs -f, exec -it sh",
          "note": "Read the logs or open a shell inside when an order fails."
        },
        {
          "from": "cli",
          "to": "ctr",
          "label": "docker stop, docker rm",
          "note": "Stop gracefully, then remove.",
          "kind": "ok",
          "vars": {
            "Running": "no"
          }
        }
      ]
    }
  ]
};
