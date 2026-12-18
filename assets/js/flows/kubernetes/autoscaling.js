FLOWS["kubernetes/autoscaling"] = {
  "title": "Traffic spike: HPA adds pods, Cluster Autoscaler adds a node",
  "nodes": [
    {
      "id": "traffic",
      "label": "Traffic ×3",
      "icon": "📈",
      "x": 100,
      "y": 100,
      "w": 130
    },
    {
      "id": "pods",
      "label": "orders pods",
      "sub": "4 → 6",
      "icon": "🟢",
      "x": 330,
      "y": 100
    },
    {
      "id": "ms",
      "label": "metrics-server",
      "sub": "CPU 105% of req",
      "icon": "📊",
      "x": 330,
      "y": 280,
      "w": 160
    },
    {
      "id": "hpa",
      "label": "HPA",
      "sub": "target 70% CPU",
      "icon": "↕️",
      "x": 580,
      "y": 280
    },
    {
      "id": "deploy",
      "label": "Deployment",
      "sub": "replicas",
      "icon": "📋",
      "x": 580,
      "y": 100
    },
    {
      "id": "pending",
      "label": "2 pods Pending",
      "sub": "no capacity",
      "icon": "⏳",
      "x": 830,
      "y": 100,
      "w": 160
    },
    {
      "id": "ca",
      "label": "Cluster Autoscaler",
      "sub": "or Karpenter",
      "icon": "🧮",
      "x": 830,
      "y": 280,
      "w": 170
    },
    {
      "id": "node",
      "label": "new node",
      "sub": "m6i.large",
      "icon": "🖥️",
      "x": 830,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Scale in",
      "steps": [
        {
          "from": "traffic",
          "to": "pods",
          "label": "load ↓",
          "note": "Traffic drops."
        },
        {
          "from": "hpa",
          "to": "deploy",
          "label": "6 → 3 after 5 min window",
          "kind": "warn",
          "note": "Scale-down waits for the stabilization window to avoid flapping."
        },
        {
          "from": "ca",
          "to": "node",
          "label": "underused → drain & remove",
          "kind": "ok",
          "note": "Nodes whose pods fit elsewhere are drained (respecting PDBs) and terminated."
        }
      ]
    },
    {
      "name": "Scale out",
      "steps": [
        {
          "from": "traffic",
          "to": "pods",
          "label": "load ↑",
          "note": "A traffic spike raises CPU usage."
        },
        {
          "from": "pods",
          "to": "ms",
          "label": "usage samples",
          "note": "Kubelet → metrics-server: average CPU is 105% of requests."
        },
        {
          "from": "ms",
          "to": "hpa",
          "label": "105% vs 70%",
          "note": "Desired = ceil(4 × 105/70) = 6",
          "code": "desired = ceil(current * metric / target)"
        },
        {
          "from": "hpa",
          "to": "deploy",
          "label": "replicas 4 → 6",
          "kind": "ok",
          "note": "The HPA updates the Deployment's replica count."
        },
        {
          "from": "deploy",
          "to": "pending",
          "label": "2 new pods",
          "kind": "warn",
          "note": "Nodes are full, so 2 pods stay Pending."
        },
        {
          "from": "ca",
          "to": "pending",
          "label": "sees unschedulable pods",
          "note": "Cluster Autoscaler simulates: would a new node fit them?"
        },
        {
          "from": "ca",
          "to": "node",
          "label": "add node (ASG +1)",
          "kind": "ok",
          "note": "1–3 minutes later the node joins and the pods are scheduled."
        }
      ]
    }
  ]
};
