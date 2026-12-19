FLOWS["cicd/rolling-recreate"] = {
  "title": "Rolling update with maxSurge 1, maxUnavailable 0",
  "nodes": [
    {
      "id": "deploy",
      "label": "Deployment",
      "sub": "image v1 → v2",
      "icon": "☸️",
      "w": 160,
      "x": 110,
      "y": 250
    },
    {
      "id": "svc",
      "label": "Service / LB",
      "sub": "ready pods only",
      "icon": "⚖️",
      "w": 160,
      "x": 400,
      "y": 440
    },
    {
      "id": "o1",
      "label": "pod v1 #1",
      "sub": "",
      "icon": "🟦",
      "x": 400,
      "y": 80
    },
    {
      "id": "o2",
      "label": "pod v1 #2",
      "sub": "",
      "icon": "🟦",
      "x": 620,
      "y": 80
    },
    {
      "id": "o3",
      "label": "pod v1 #3",
      "sub": "",
      "icon": "🟦",
      "x": 840,
      "y": 80
    },
    {
      "id": "n1",
      "label": "pod v2 #1",
      "sub": "surge",
      "icon": "🟩",
      "x": 400,
      "y": 260
    },
    {
      "id": "n2",
      "label": "pod v2 #2",
      "sub": "",
      "icon": "🟩",
      "x": 620,
      "y": 260
    },
    {
      "id": "n3",
      "label": "pod v2 #3",
      "sub": "",
      "icon": "🟩",
      "x": 840,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Rolling",
      "steps": [
        {
          "from": "deploy",
          "to": "n1",
          "label": "create 1 surge pod (4 total)",
          "note": "MaxSurge 1 lets one extra pod exist; maxUnavailable 0 keeps all 3 old ones serving.",
          "vars": {
            "v1": "3",
            "v2": "0"
          }
        },
        {
          "from": "svc",
          "to": "n1",
          "label": "readiness probe passes → add",
          "kind": "ok",
          "note": "Traffic reaches v2 only once it's ready."
        },
        {
          "from": "deploy",
          "to": "o1",
          "label": "terminate v1 #1 (graceful)",
          "kind": "warn",
          "note": "SIGTERM → stop accepting, finish in-flight requests.",
          "vars": {
            "v1": "2",
            "v2": "1"
          }
        },
        {
          "from": "deploy",
          "to": "n2",
          "label": "next surge pod",
          "note": "Repeat one at a time."
        },
        {
          "from": "deploy",
          "to": "o2",
          "label": "terminate v1 #2",
          "kind": "warn",
          "note": "Old and new versions serve together: changes must be backward compatible.",
          "vars": {
            "v1": "1",
            "v2": "2"
          }
        },
        {
          "from": "deploy",
          "to": "n3",
          "label": "last v2 pod",
          "note": "Final step."
        },
        {
          "from": "deploy",
          "to": "o3",
          "label": "terminate v1 #3",
          "kind": "ok",
          "note": "Rollout complete with no downtime.",
          "vars": {
            "v1": "0",
            "v2": "3"
          }
        }
      ]
    },
    {
      "name": "Bad version",
      "steps": [
        {
          "from": "deploy",
          "to": "n1",
          "label": "create v2 pod",
          "note": "A broken image."
        },
        {
          "at": "n1",
          "label": "readiness fails",
          "kind": "err",
          "note": "The pod never becomes ready."
        },
        {
          "at": "deploy",
          "label": "rollout stalls",
          "kind": "warn",
          "note": "Because maxUnavailable is 0, all v1 pods keep serving.",
          "vars": {
            "Users_hit": "0"
          }
        },
        {
          "from": "deploy",
          "to": "o1",
          "label": "rollout undo → v1",
          "kind": "ok",
          "note": "Users never noticed."
        }
      ]
    }
  ]
};
