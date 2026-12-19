FLOWS["docker/container-lifecycle"] = {
  "title": "order-service container: start, stop, and an out of memory kill",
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
          "note": "docker run is create plus start.",
          "vars": {
            "State": "running",
            "Exit_code": "-"
          }
        },
        {
          "from": "logs",
          "to": "running",
          "label": "docker logs -f",
          "note": "Read what it prints, or exec in to look around."
        },
        {
          "from": "running",
          "to": "paused",
          "label": "docker pause",
          "note": "Processes are frozen; unpause resumes.",
          "vars": {
            "State": "paused"
          }
        },
        {
          "from": "running",
          "to": "exited",
          "label": "docker stop: SIGTERM, exit 143",
          "note": "order-service finishes the orders in progress and stops cleanly.",
          "vars": {
            "State": "exited",
            "Exit_code": "143"
          }
        },
        {
          "from": "exited",
          "to": "removed",
          "label": "docker rm",
          "note": "The writable layer is deleted. Keep data in volumes.",
          "kind": "ok",
          "vars": {
            "State": "removed"
          }
        }
      ]
    },
    {
      "name": "Out of memory at dinner rush",
      "steps": [
        {
          "at": "running",
          "label": "heap grows past 512 MB limit",
          "note": "A memory leak plus Friday traffic hits the container limit.",
          "kind": "warn",
          "vars": {
            "State": "running",
            "Exit_code": "-"
          }
        },
        {
          "from": "running",
          "to": "exited",
          "label": "killed, exit 137",
          "note": "SIGKILL: no graceful shutdown. Orders in flight fail.",
          "kind": "err",
          "vars": {
            "State": "exited",
            "Exit_code": "137"
          }
        },
        {
          "from": "policy",
          "to": "running",
          "label": "restart (attempt 1 of 5)",
          "note": "The restart policy brings it back. Then fix the cause: memory limit and -XX:MaxRAMPercentage.",
          "kind": "ok",
          "vars": {
            "State": "running"
          }
        }
      ]
    }
  ]
};
