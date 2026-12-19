FLOWS["kubernetes/commands"] = {
  "title": "order-service v1.5 will not start: debugging with kubectl",
  "nodes": [
    {
      "id": "you",
      "label": "kubectl",
      "sub": "your terminal",
      "icon": "⌨️",
      "x": 110,
      "y": 250
    },
    {
      "id": "api",
      "label": "API server",
      "icon": "🚪",
      "x": 360,
      "y": 250
    },
    {
      "id": "deploy",
      "label": "deploy/orders",
      "sub": "rollout",
      "icon": "📋",
      "x": 640,
      "y": 80
    },
    {
      "id": "pod",
      "label": "pod orders-x",
      "sub": "CrashLoopBackOff",
      "icon": "🔴",
      "w": 170,
      "x": 640,
      "y": 250
    },
    {
      "id": "svc",
      "label": "svc/orders",
      "sub": "port-forward",
      "icon": "🔀",
      "x": 640,
      "y": 420
    },
    {
      "id": "logs",
      "label": "logs --previous",
      "sub": "missing DB_PASSWORD",
      "icon": "📜",
      "w": 190,
      "x": 890,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Debug",
      "steps": [
        {
          "from": "you",
          "to": "api",
          "label": "kubectl rollout status deploy/orders",
          "note": "The rollout isn't progressing.",
          "vars": {
            "Rollout": "stuck"
          }
        },
        {
          "from": "api",
          "to": "deploy",
          "label": "new ReplicaSet stuck",
          "kind": "warn",
          "note": "New ReplicaSet stuck"
        },
        {
          "from": "you",
          "to": "pod",
          "label": "kubectl get pods -l app=orders",
          "note": "Pod is CrashLoopBackOff.",
          "vars": {
            "Pod": "CrashLoopBackOff"
          }
        },
        {
          "from": "you",
          "to": "pod",
          "label": "kubectl describe pod orders-x",
          "note": "Events: Back-off restarting failed container, exit code 1."
        },
        {
          "from": "pod",
          "to": "logs",
          "label": "kubectl logs orders-x --previous",
          "kind": "err",
          "note": "The crashed container's logs show the cause: \"Access denied for user order_app\". The new version expects a secret that was never created.",
          "vars": {
            "Cause": "DB password secret missing"
          }
        },
        {
          "from": "you",
          "to": "deploy",
          "label": "kubectl rollout undo deploy/orders",
          "kind": "ok",
          "note": "Roll back immediately, then fix the secret.",
          "vars": {
            "Rollout": "undone (v1.4)"
          }
        },
        {
          "from": "you",
          "to": "svc",
          "label": "kubectl port-forward svc/orders 8080:80",
          "kind": "ok",
          "note": "Verify locally: curl localhost:8080/actuator/health.",
          "vars": {
            "Health": "UP"
          }
        }
      ]
    }
  ]
};
