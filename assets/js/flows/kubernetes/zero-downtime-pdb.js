FLOWS["kubernetes/zero-downtime-pdb"] = {
  "title": "Zero-downtime pod termination during a live checkout",
  "nodes": [
    {
      "id": "alb",
      "label": "Ingress / ALB",
      "sub": "endpoint list",
      "icon": "⚖️",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 155
    },
    {
      "id": "p1",
      "label": "order-api (old)",
      "sub": "preStop 10s",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 155
    },
    {
      "id": "p2",
      "label": "order-api (new)",
      "sub": "Ready",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 360
    },
    {
      "id": "pdb",
      "label": "PDB Guard",
      "sub": "minAvailable: 2",
      "icon": "🛡️",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Graceful drain",
      "steps": [
        {
          "from": "pdb",
          "to": "p2",
          "label": "new pod Ready",
          "kind": "ok",
          "note": "New replica passes readiness probe before old pod is touched.",
          "vars": {
            "Active_502s": "0",
            "Old_Pod": "Serving"
          }
        },
        {
          "from": "alb",
          "to": "p1",
          "label": "remove IP + preStop",
          "note": "Pod marked Terminating; preStop sleeps 10s while ALB drains traffic.",
          "vars": {
            "Old_Pod": "preStop (10s)"
          }
        },
        {
          "at": "p1",
          "label": "SIGTERM → finish order",
          "note": "Spring Boot finishes the in-flight UPI checkout and exits 0.",
          "vars": {
            "Old_Pod": "Exited 0"
          }
        },
        {
          "from": "alb",
          "to": "p2",
          "label": "100% traffic",
          "kind": "ok",
          "note": "All live shoppers land on the new pod with zero dropped requests.",
          "vars": {
            "Active_502s": "0",
            "Old_Pod": "Removed"
          }
        }
      ]
    }
  ]
};
