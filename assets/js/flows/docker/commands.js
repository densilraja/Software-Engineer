FLOWS["docker/commands"] = {
  "title": "What each command touches: CLI → daemon → image, container, network, volume",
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
      "name": "Build & ship",
      "steps": [
        {
          "from": "cli",
          "to": "daemon",
          "label": "docker build -t orders:1.4.2 .",
          "note": "The CLI sends the build context to the daemon."
        },
        {
          "from": "daemon",
          "to": "img",
          "label": "layers created",
          "kind": "ok",
          "note": "The image is stored locally."
        },
        {
          "from": "cli",
          "to": "img",
          "label": "docker tag … ghcr.io/acme/orders:1.4.2",
          "note": "Adds a registry name to the same image."
        },
        {
          "from": "img",
          "to": "reg",
          "label": "docker push",
          "kind": "ok",
          "note": "Layers are uploaded; others can docker pull."
        }
      ]
    },
    {
      "name": "Run & debug",
      "steps": [
        {
          "from": "cli",
          "to": "net",
          "label": "docker network create shop",
          "note": "Docker network create shop"
        },
        {
          "from": "cli",
          "to": "vol",
          "label": "docker volume create pgdata",
          "note": "Docker volume create pgdata"
        },
        {
          "from": "cli",
          "to": "ctr",
          "label": "docker run -d -p 8080:8080 --network shop -v …",
          "note": "Creates and starts a container from the image.",
          "code": "docker run -d --name orders -p 8080:8080 \\\n  --network shop -v pgdata:/data orders:1.4.2"
        },
        {
          "from": "ctr",
          "to": "net",
          "label": "joined network",
          "note": "Joined network"
        },
        {
          "from": "ctr",
          "to": "vol",
          "label": "mounted volume",
          "note": "Mounted volume"
        },
        {
          "from": "cli",
          "to": "logs",
          "label": "docker logs -f / exec -it sh",
          "kind": "ok",
          "note": "Read output or open a shell inside the running container."
        },
        {
          "from": "cli",
          "to": "ctr",
          "label": "docker stop → docker rm",
          "kind": "warn",
          "note": "Stop (SIGTERM) then remove."
        }
      ]
    }
  ]
};
