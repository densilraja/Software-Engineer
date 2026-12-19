FLOWS["devops-projects/p08-k8s-kubeadm"] = {
  "title": "Rolling update to 1.1",
  "nodes": [
    {
      "id": "jk",
      "label": "Jenkins",
      "sub": "push :1.1",
      "icon": "🤵",
      "x": 120,
      "y": 260
    },
    {
      "id": "api",
      "label": "API server",
      "sub": "set image",
      "icon": "☸️",
      "x": 340,
      "y": 260
    },
    {
      "id": "old",
      "label": "Pods v1.0",
      "sub": "3 running",
      "icon": "📦",
      "x": 600,
      "y": 100
    },
    {
      "id": "new",
      "label": "Pods v1.1",
      "sub": "starting",
      "icon": "📦",
      "x": 600,
      "y": 420
    },
    {
      "id": "svc",
      "label": "Service",
      "sub": "NodePort 30080",
      "icon": "🔀",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Zero downtime release",
      "steps": [
        {
          "from": "jk",
          "to": "api",
          "label": "kubectl set image",
          "note": "The Deployment gets the new tag."
        },
        {
          "from": "api",
          "to": "new",
          "label": "create new pod",
          "note": "One v1.1 pod starts."
        },
        {
          "from": "new",
          "to": "svc",
          "label": "ready",
          "note": "Its readiness probe passes, so the Service sends it traffic.",
          "kind": "ok"
        },
        {
          "from": "api",
          "to": "old",
          "label": "remove one old pod",
          "note": "One v1.0 pod is terminated, and the cycle repeats."
        },
        {
          "from": "svc",
          "to": "new",
          "label": "all on 1.1",
          "note": "All traffic is on the new version.",
          "kind": "ok",
          "code": "kubectl set image deployment/webapp webapp=example/webapp:1.1\nkubectl rollout status deployment/webapp",
          "lang": "bash"
        }
      ]
    }
  ]
};
