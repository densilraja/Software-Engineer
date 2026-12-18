FLOWS["docker/containers-vs-vms"] = {
  "title": "docker run: from CLI to an isolated process",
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
          "note": "The CLI talks to the Docker daemon's API."
        },
        {
          "from": "dockerd",
          "to": "containerd",
          "label": "pull image, create task",
          "note": "Containerd manages images and container lifecycles."
        },
        {
          "from": "containerd",
          "to": "runc",
          "label": "OCI bundle",
          "note": "Runc does the low-level work."
        },
        {
          "from": "runc",
          "to": "ns",
          "label": "unshare namespaces",
          "note": "The process gets its own PID tree, network stack and filesystem view."
        },
        {
          "from": "runc",
          "to": "cg",
          "label": "apply limits",
          "note": "Memory and CPU limits enforced by the kernel."
        },
        {
          "from": "runc",
          "to": "proc",
          "label": "exec nginx",
          "kind": "ok",
          "note": "Starts in milliseconds: no OS to boot."
        },
        {
          "from": "proc",
          "to": "kernel",
          "label": "syscalls → same kernel",
          "kind": "warn",
          "note": "All containers share the host kernel; that's the efficiency and the isolation trade-off."
        }
      ]
    }
  ]
};
