FLOWS["kubernetes/deployments"] = {
  "title": "Rolling out order-service 1.5 with zero downtime, then rolling back a bad one",
  "nodes": [
    {
      "id": "dep",
      "label": "Deployment",
      "sub": "replicas: 3",
      "icon": "📋",
      "x": 500,
      "y": 70
    },
    {
      "id": "rs1",
      "label": "ReplicaSet v1",
      "sub": "orders-6c4b",
      "icon": "🗂️",
      "x": 250,
      "y": 200
    },
    {
      "id": "rs2",
      "label": "ReplicaSet v2",
      "sub": "orders-7d9f",
      "icon": "🗂️",
      "x": 750,
      "y": 200
    },
    {
      "id": "a1",
      "label": "pod v1-a",
      "icon": "🟦",
      "x": 130,
      "y": 350,
      "w": 110
    },
    {
      "id": "a2",
      "label": "pod v1-b",
      "icon": "🟦",
      "x": 250,
      "y": 350,
      "w": 110
    },
    {
      "id": "a3",
      "label": "pod v1-c",
      "icon": "🟦",
      "x": 370,
      "y": 350,
      "w": 110
    },
    {
      "id": "b1",
      "label": "pod v2-a",
      "icon": "🟩",
      "x": 630,
      "y": 350,
      "w": 110
    },
    {
      "id": "b2",
      "label": "pod v2-b",
      "icon": "🟩",
      "x": 750,
      "y": 350,
      "w": 110
    },
    {
      "id": "b3",
      "label": "pod v2-c",
      "icon": "🟩",
      "x": 870,
      "y": 350,
      "w": 110
    },
    {
      "id": "svc",
      "label": "Service",
      "sub": "selector app=orders",
      "icon": "🔀",
      "x": 500,
      "y": 470,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Rolling update",
      "steps": [
        {
          "at": "dep",
          "label": "image: 1.4 → 1.5",
          "note": "Changing the pod template starts a rollout.",
          "code": "kubectl set image deploy/orders app=orders:1.5.0",
          "vars": {
            "v1_pods": "3",
            "v2_pods": "0"
          }
        },
        {
          "from": "dep",
          "to": "rs2",
          "label": "create RS v2 (0 → 1)",
          "note": "A new ReplicaSet is created for the new template hash."
        },
        {
          "from": "rs2",
          "to": "b1",
          "label": "start v2-a",
          "note": "MaxSurge 1: 4 pods for a moment.",
          "vars": {
            "v2_pods": "1"
          }
        },
        {
          "from": "svc",
          "to": "b1",
          "label": "Ready → receives traffic",
          "kind": "ok",
          "note": "Readiness probe passes; traffic now goes to both versions."
        },
        {
          "from": "rs1",
          "to": "a1",
          "label": "scale v1 3 → 2",
          "kind": "warn",
          "note": "Only then is an old pod removed (maxUnavailable 0).",
          "vars": {
            "v1_pods": "2"
          }
        },
        {
          "from": "rs2",
          "to": "b2",
          "label": "v2-b Ready, v1-b removed",
          "note": "Repeat…",
          "vars": {
            "v1_pods": "1",
            "v2_pods": "2"
          }
        },
        {
          "from": "rs2",
          "to": "b3",
          "label": "v2-c Ready, v1-c removed",
          "kind": "ok",
          "note": "…until v2 has 3 pods and v1 has 0.",
          "vars": {
            "v1_pods": "0",
            "v2_pods": "3"
          }
        }
      ]
    },
    {
      "name": "Bad release & rollback",
      "steps": [
        {
          "from": "rs2",
          "to": "b1",
          "label": "start v2-a",
          "note": "New version starts…",
          "vars": {
            "v1_pods": "3",
            "v2_pods": "1 (not ready)"
          }
        },
        {
          "at": "b1",
          "label": "readiness fails",
          "kind": "err",
          "note": "…but never becomes Ready."
        },
        {
          "from": "svc",
          "to": "a2",
          "label": "still serving v1",
          "kind": "ok",
          "note": "Users are not affected thanks to readiness gating.",
          "vars": {
            "Users_affected": "0"
          }
        },
        {
          "from": "dep",
          "to": "rs1",
          "label": "rollout undo → v1 back to 3",
          "kind": "ok",
          "note": "Kubectl rollout undo scales the old ReplicaSet back up and v2 down.",
          "code": "kubectl rollout undo deploy/orders",
          "vars": {
            "v1_pods": "3",
            "v2_pods": "0"
          }
        }
      ]
    }
  ]
};
