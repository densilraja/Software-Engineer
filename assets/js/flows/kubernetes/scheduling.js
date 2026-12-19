FLOWS["kubernetes/scheduling"] = {
  "title": "Where does the new order-service pod go?",
  "nodes": [
    {
      "id": "pod",
      "label": "Pending pod",
      "sub": "req 2 CPU · tolerates gpu",
      "icon": "🧩",
      "w": 190,
      "x": 120,
      "y": 250
    },
    {
      "id": "sched",
      "label": "Scheduler",
      "sub": "filter → score",
      "icon": "📐",
      "x": 360,
      "y": 250
    },
    {
      "id": "n1",
      "label": "node-1",
      "sub": "0.5 CPU free",
      "icon": "🖥️",
      "x": 640,
      "y": 70
    },
    {
      "id": "n2",
      "label": "node-2",
      "sub": "taint: dedicated=db",
      "icon": "🖥️",
      "x": 640,
      "y": 190,
      "w": 170
    },
    {
      "id": "n3",
      "label": "node-3",
      "sub": "4 CPU free · 1a",
      "icon": "🖥️",
      "x": 640,
      "y": 310
    },
    {
      "id": "n4",
      "label": "node-4 (gpu)",
      "sub": "6 CPU free · 1b",
      "icon": "🖥️",
      "x": 640,
      "y": 430,
      "w": 160
    },
    {
      "id": "api",
      "label": "API server",
      "sub": "Binding",
      "icon": "🚪",
      "x": 890,
      "y": 250,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Filter & score",
      "steps": [
        {
          "from": "pod",
          "to": "sched",
          "label": "unscheduled pod",
          "note": "The scheduler watches pods with no nodeName."
        },
        {
          "from": "sched",
          "to": "n1",
          "label": "✗ insufficient cpu",
          "kind": "err",
          "note": "Requests (2 CPU) don't fit in the unrequested capacity.",
          "vars": {
            "node-1": "no (cpu)"
          }
        },
        {
          "from": "sched",
          "to": "n2",
          "label": "✗ untolerated taint",
          "kind": "err",
          "note": "Taint dedicated=db repels pods without a matching toleration.",
          "vars": {
            "node-2": "no (taint)"
          }
        },
        {
          "from": "sched",
          "to": "n3",
          "label": "✓ feasible, score 71",
          "note": "Feasible nodes are scored: spread, balance, image locality, preferred affinity.",
          "vars": {
            "node-3": "71"
          }
        },
        {
          "from": "sched",
          "to": "n4",
          "label": "✓ feasible, score 88",
          "kind": "ok",
          "note": "Anti-affinity prefers a zone without another replica, so node-4 scores higher.",
          "vars": {
            "node-4": "88"
          }
        },
        {
          "from": "sched",
          "to": "api",
          "label": "bind pod → node-4",
          "kind": "ok",
          "note": "The binding is written; kubelet on node-4 starts the pod.",
          "vars": {
            "Placed": "node-4"
          }
        }
      ]
    },
    {
      "name": "Nothing fits",
      "steps": [
        {
          "from": "pod",
          "to": "sched",
          "label": "pod requests 8 CPU",
          "note": "Bigger request this time."
        },
        {
          "from": "sched",
          "to": "n4",
          "label": "✗ every node filtered",
          "kind": "err",
          "note": "No node has 8 CPU free."
        },
        {
          "at": "pod",
          "label": "Pending: 0/4 nodes available",
          "kind": "warn",
          "note": "Kubectl describe shows why each node was rejected; Cluster Autoscaler may add a node.",
          "vars": {
            "Placed": "Pending"
          }
        }
      ]
    }
  ]
};
