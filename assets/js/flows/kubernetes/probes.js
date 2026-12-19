FLOWS["kubernetes/probes"] = {
  "title": "order-service probes: slow start, DB outage, and a stuck pod",
  "nodes": [
    {
      "id": "kubelet",
      "label": "kubelet",
      "sub": "runs probes",
      "icon": "🤖",
      "x": 120,
      "y": 250
    },
    {
      "id": "startup",
      "label": "startupProbe",
      "sub": "/health/liveness",
      "icon": "🚀",
      "x": 400,
      "y": 80
    },
    {
      "id": "live",
      "label": "livenessProbe",
      "sub": "/health/liveness",
      "icon": "❤️",
      "x": 400,
      "y": 250
    },
    {
      "id": "ready",
      "label": "readinessProbe",
      "sub": "/health/readiness",
      "icon": "✅",
      "x": 400,
      "y": 420
    },
    {
      "id": "app",
      "label": "orders container",
      "icon": "☕",
      "x": 680,
      "y": 250,
      "w": 170
    },
    {
      "id": "svc",
      "label": "Service endpoints",
      "icon": "🔀",
      "x": 880,
      "y": 420,
      "w": 170
    },
    {
      "id": "restart",
      "label": "Restart container",
      "icon": "🔄",
      "x": 880,
      "y": 100,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Healthy boot",
      "steps": [
        {
          "from": "kubelet",
          "to": "startup",
          "label": "every 5s, up to 30×",
          "note": "Until startup succeeds, liveness/readiness are paused, so a slow JVM isn't killed.",
          "vars": {
            "Startup": "checking",
            "Ready": "no"
          }
        },
        {
          "from": "startup",
          "to": "app",
          "label": "200 OK at 40s",
          "kind": "ok",
          "note": "Startup succeeded.",
          "vars": {
            "Startup": "passed at 40 s"
          }
        },
        {
          "from": "kubelet",
          "to": "ready",
          "label": "now check readiness",
          "note": "Now check readiness"
        },
        {
          "from": "ready",
          "to": "svc",
          "label": "add pod to endpoints",
          "kind": "ok",
          "note": "Only now does the pod receive traffic.",
          "vars": {
            "Ready": "yes"
          }
        }
      ]
    },
    {
      "name": "DB down (readiness)",
      "steps": [
        {
          "from": "ready",
          "to": "app",
          "label": "/readiness → 503",
          "kind": "warn",
          "note": "The orders database has a 2 minute failover. The DB pool fails, so readiness returns 503.",
          "vars": {
            "Ready": "no (DB down)"
          }
        },
        {
          "from": "ready",
          "to": "svc",
          "label": "remove from endpoints",
          "kind": "warn",
          "note": "Traffic stops going to this pod."
        },
        {
          "from": "live",
          "to": "app",
          "label": "/liveness → 200",
          "kind": "ok",
          "note": "Liveness doesn't check the DB, so the pod isn't restarted pointlessly.",
          "vars": {
            "Restarted": "no"
          }
        }
      ]
    },
    {
      "name": "Deadlock (liveness)",
      "steps": [
        {
          "from": "live",
          "to": "app",
          "label": "timeout ×3",
          "kind": "err",
          "note": "The process is stuck: liveness fails 3 times.",
          "vars": {
            "Live": "failing x3"
          }
        },
        {
          "from": "kubelet",
          "to": "restart",
          "label": "kill & restart",
          "kind": "warn",
          "note": "Kubelet restarts the container; startup probe runs again."
        },
        {
          "from": "restart",
          "to": "app",
          "label": "fresh process",
          "kind": "ok",
          "note": "Self-healed.",
          "vars": {
            "Restarted": "yes"
          }
        }
      ]
    }
  ]
};
