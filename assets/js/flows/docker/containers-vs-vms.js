FLOWS["docker/containers-vs-vms"] = {
  "title": "What really happens on docker run order-service",
  "nodes": [
    {
      "id": "cli",
      "label": "docker CLI",
      "sub": "docker run nginx",
      "icon": "⌨️",
      "w": 170,
      "x": 110,
      "y": 100
    },
    {
      "id": "dockerd",
      "label": "dockerd",
      "sub": "API daemon",
      "icon": "🐳",
      "x": 110,
      "y": 300
    },
    {
      "id": "containerd",
      "label": "containerd",
      "sub": "image + lifecycle",
      "icon": "📦",
      "w": 160,
      "x": 380,
      "y": 300
    },
    {
      "id": "runc",
      "label": "runc",
      "sub": "OCI runtime",
      "icon": "⚙️",
      "x": 640,
      "y": 300
    },
    {
      "id": "ns",
      "label": "Namespaces",
      "sub": "pid, net, mnt, uts",
      "icon": "🫧",
      "w": 170,
      "x": 640,
      "y": 100
    },
    {
      "id": "cg",
      "label": "cgroups",
      "sub": "512 MB, 1 CPU",
      "icon": "📏",
      "x": 880,
      "y": 100
    },
    {
      "id": "proc",
      "label": "nginx process",
      "sub": "PID 1 inside, 48213 on host",
      "icon": "🟢",
      "w": 220,
      "x": 880,
      "y": 300
    },
    {
      "id": "kernel",
      "label": "Host kernel",
      "sub": "shared",
      "icon": "🧠",
      "w": 160,
      "x": 640,
      "y": 460
    }
  ],
  "scenarios": [
    {
      "name": "Start a container",
      "steps": [
        {
          "from": "cli",
          "to": "dockerd",
          "label": "POST /containers/create",
          "note": "The CLI calls the Docker API.",
          "vars": {
            "Boot_time": "-"
          }
        },
        {
          "from": "dockerd",
          "to": "containerd",
          "label": "pull image, create task",
          "note": "containerd manages images and containers."
        },
        {
          "from": "containerd",
          "to": "runc",
          "label": "OCI bundle",
          "note": "runc does the low level work."
        },
        {
          "from": "runc",
          "to": "ns",
          "label": "new namespaces",
          "note": "The process gets its own process list, network and filesystem view."
        },
        {
          "from": "runc",
          "to": "cg",
          "label": "apply limits",
          "note": "1 CPU and 512 MB, enforced by the kernel."
        },
        {
          "from": "runc",
          "to": "proc",
          "label": "exec java -jar app.jar",
          "note": "Starts in milliseconds; there is no OS to boot, unlike a VM that takes a minute.",
          "vars": {
            "Boot_time": "~0.5 s (VM ~60 s)"
          }
        },
        {
          "from": "proc",
          "to": "kernel",
          "label": "same host kernel",
          "note": "All containers share one kernel. That is why 20 fit where 3 VMs would.",
          "kind": "ok"
        }
      ]
    }
  ]
};
