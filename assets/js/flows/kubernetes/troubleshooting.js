FLOWS["kubernetes/troubleshooting"] = {
  "title": "Triage a crashing order-api pod during dinner rush",
  "nodes": [
    {
      "id": "ops",
      "label": "On-call",
      "sub": "kubectl",
      "icon": "🧑‍💻",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "api",
      "label": "API Server",
      "sub": "events + status",
      "icon": "🧠",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "pod",
      "label": "order-api",
      "sub": "CrashLoopBackOff",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "fix",
      "label": "Deployment",
      "sub": "memory 1Gi",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Find OOMKilled",
      "steps": [
        {
          "from": "ops",
          "to": "api",
          "label": "get pods",
          "note": "Pod shows CrashLoopBackOff with 5 restarts.",
          "vars": {
            "Status": "CrashLoopBackOff",
            "Restarts": "5"
          }
        },
        {
          "from": "ops",
          "to": "api",
          "label": "describe pod",
          "kind": "err",
          "note": "Last State says Reason: OOMKilled, Exit Code 137.",
          "vars": {
            "Exit_Code": "137 (OOM)"
          }
        },
        {
          "from": "ops",
          "to": "pod",
          "label": "logs --previous",
          "note": "Confirms memory spike during bulk menu JSON export.",
          "vars": {
            "Cause": "512Mi limit hit"
          }
        },
        {
          "from": "ops",
          "to": "fix",
          "label": "bump to 1Gi",
          "kind": "ok",
          "note": "Update memory limit and MaxRAMPercentage; pod stays Running.",
          "vars": {
            "Status": "Running",
            "Restarts": "0"
          }
        }
      ]
    }
  ]
};
