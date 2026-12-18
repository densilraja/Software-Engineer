FLOWS["docker/container-lifecycle"] = {
  "title": "Run, inspect, graceful stop, and an OOM kill with restart",
  "nodes": [
    {
      "id": "created",
      "label": "created",
      "sub": "docker create",
      "icon": "🆕",
      "x": 100,
      "y": 250
    },
    {
      "id": "running",
      "label": "running",
      "sub": "PID 1 = java",
      "icon": "🟢",
      "x": 360,
      "y": 250
    },
    {
      "id": "paused",
      "label": "paused",
      "sub": "cgroup freezer",
      "icon": "⏸️",
      "x": 360,
      "y": 450
    },
    {
      "id": "exited",
      "label": "exited",
      "sub": "exit code",
      "icon": "⏹️",
      "x": 640,
      "y": 250
    },
    {
      "id": "removed",
      "label": "removed",
      "sub": "docker rm",
      "icon": "🗑️",
      "x": 880,
      "y": 250
    },
    {
      "id": "logs",
      "label": "logs / exec",
      "sub": "debugging",
      "icon": "🔍",
      "x": 360,
      "y": 70
    },
    {
      "id": "policy",
      "label": "Restart policy",
      "sub": "on-failure",
      "icon": "🔁",
      "w": 160,
      "x": 640,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Normal",
      "steps": [
        {
          "from": "created",
          "to": "running",
          "label": "docker start",
          "note": "Docker run = create + start."
        },
        {
          "from": "logs",
          "to": "running",
          "label": "docker logs -f / exec -it sh",
          "note": "Read stdout/stderr or open a shell inside."
        },
        {
          "from": "running",
          "to": "paused",
          "label": "docker pause",
          "note": "Processes frozen via cgroups; unpause resumes."
        },
        {
          "from": "running",
          "to": "exited",
          "label": "docker stop → SIGTERM → exit 143/0",
          "kind": "ok",
          "note": "The app shuts down gracefully within the timeout."
        },
        {
          "from": "exited",
          "to": "removed",
          "label": "docker rm",
          "note": "The writable layer is deleted: use volumes for data."
        }
      ]
    },
    {
      "name": "OOM",
      "steps": [
        {
          "at": "running",
          "label": "heap grows past --memory 512m",
          "kind": "warn",
          "note": "The cgroup memory limit is reached."
        },
        {
          "from": "running",
          "to": "exited",
          "label": "OOM killer → exit 137",
          "kind": "err",
          "note": "SIGKILL: no graceful shutdown."
        },
        {
          "from": "policy",
          "to": "running",
          "label": "restart (attempt 1/5)",
          "kind": "warn",
          "note": "On-failure restarts it; fix the root cause (limits, -XX:MaxRAMPercentage, leak)."
        }
      ]
    }
  ]
};
