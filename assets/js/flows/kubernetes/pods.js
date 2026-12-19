FLOWS["kubernetes/pods"] = {
  "title": "An order-service pod: migrate, run with a log sidecar, shut down cleanly",
  "nodes": [
    {
      "id": "kubelet",
      "label": "kubelet",
      "sub": "node agent",
      "icon": "🤖",
      "x": 100,
      "y": 210
    },
    {
      "id": "init",
      "label": "init: migrate",
      "sub": "runs to completion",
      "icon": "⏳",
      "x": 360,
      "y": 130
    },
    {
      "id": "app",
      "label": "app container",
      "sub": ":8080",
      "icon": "☕",
      "x": 500,
      "y": 270
    },
    {
      "id": "side",
      "label": "sidecar",
      "sub": "log shipper",
      "icon": "📤",
      "x": 670,
      "y": 130
    },
    {
      "id": "vol",
      "label": "emptyDir /logs",
      "sub": "shared volume",
      "icon": "📁",
      "x": 670,
      "y": 290,
      "w": 160
    },
    {
      "id": "svc",
      "label": "Service",
      "sub": "endpoints",
      "icon": "🔀",
      "x": 900,
      "y": 210,
      "w": 140
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "external",
      "icon": "🗄️",
      "x": 360,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Start up",
      "steps": [
        {
          "from": "kubelet",
          "to": "init",
          "label": "start init container",
          "note": "Init containers run first, one at a time, and must exit 0.",
          "code": "initContainers:\n  - name: migrate\n    image: flyway:10",
          "vars": {
            "Phase": "Init"
          }
        },
        {
          "from": "init",
          "to": "db",
          "label": "run migrations",
          "kind": "ok",
          "note": "Example: schema migration before the app starts.",
          "vars": {
            "Schema": "V7 applied"
          }
        },
        {
          "from": "kubelet",
          "to": "app",
          "label": "start app",
          "note": "Only after init succeeds do app containers start.",
          "vars": {
            "Phase": "Running"
          }
        },
        {
          "from": "kubelet",
          "to": "side",
          "label": "start sidecar",
          "note": "Sidecars run alongside the app for the pod's lifetime."
        },
        {
          "from": "app",
          "to": "vol",
          "label": "write logs",
          "note": "Containers share volumes…"
        },
        {
          "from": "side",
          "to": "vol",
          "label": "tail & ship",
          "note": "…and the same network namespace (localhost)."
        },
        {
          "from": "svc",
          "to": "app",
          "label": "Ready → traffic",
          "kind": "ok",
          "note": "When the readiness probe passes, the pod is added to Service endpoints.",
          "vars": {
            "Ready": "yes"
          }
        }
      ]
    },
    {
      "name": "Crash & shutdown",
      "steps": [
        {
          "at": "app",
          "label": "exit 1",
          "kind": "err",
          "note": "The app crashes (e.g.",
          "vars": {
            "Restarts": "1"
          }
        },
        {
          "from": "kubelet",
          "to": "app",
          "label": "restart (back-off 10s, 20s, 40s…)",
          "kind": "warn",
          "note": "RestartPolicy Always restarts it with growing delays → CrashLoopBackOff.",
          "vars": {
            "Restarts": "3 (back-off 40 s)"
          }
        },
        {
          "from": "svc",
          "to": "app",
          "label": "remove from endpoints",
          "kind": "warn",
          "note": "On deletion the pod is first removed from Services.",
          "vars": {
            "Ready": "no (terminating)"
          }
        },
        {
          "from": "kubelet",
          "to": "app",
          "label": "preStop + SIGTERM",
          "note": "PreStop hook, then SIGTERM: finish in-flight requests.",
          "vars": {
            "In_flight_orders": "finishing"
          }
        },
        {
          "at": "app",
          "label": "SIGKILL after 30s grace",
          "kind": "err",
          "note": "If still running after terminationGracePeriodSeconds, it's killed.",
          "vars": {
            "Phase": "killed if over 30 s"
          }
        }
      ]
    }
  ]
};
