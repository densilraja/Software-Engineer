FLOWS["kubernetes/autoscaling"] = {
  "title": "Friday 8 PM: the order spike adds pods, then a node",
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
          "note": "After 11 PM orders drop.",
          "vars": {
            "Pods": "6",
            "Nodes": "4"
          }
        },
        {
          "from": "hpa",
          "to": "deploy",
          "label": "6 → 3 after 5 min window",
          "kind": "warn",
          "note": "Scale-down waits for the stabilization window to avoid flapping.",
          "vars": {
            "Pods": "3"
          }
        },
        {
          "from": "ca",
          "to": "node",
          "label": "underused → drain & remove",
          "kind": "ok",
          "note": "Nodes whose pods fit elsewhere are drained (respecting PDBs) and terminated.",
          "vars": {
            "Nodes": "3"
          }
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
          "note": "8 PM on Friday: orders triple and CPU on order-service pods rises.",
          "vars": {
            "Pods": "4",
            "Nodes": "3",
            "CPU": "105%"
          }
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
          "note": "The HPA updates the Deployment's replica count.",
          "vars": {
            "Pods": "6 wanted"
          }
        },
        {
          "from": "deploy",
          "to": "pending",
          "label": "2 new pods",
          "kind": "warn",
          "note": "Nodes are full, so 2 pods stay Pending.",
          "vars": {
            "Pending": "2"
          }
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
          "note": "1–3 minutes later the node joins and the pods are scheduled.",
          "vars": {
            "Nodes": "4",
            "Pending": "0"
          }
        }
      ]
    }
  ]
};
