FLOWS["cicd/canary"] = {
  "title": "Argo Rollouts canary with automated analysis",
  "nodes": [
    {
      "id": "users",
      "label": "Users",
      "sub": "",
      "icon": "👥",
      "x": 100,
      "y": 250
    },
    {
      "id": "router",
      "label": "Traffic router",
      "sub": "weights",
      "icon": "🔀",
      "w": 160,
      "x": 340,
      "y": 250
    },
    {
      "id": "stable",
      "label": "Stable v1",
      "sub": "90%",
      "icon": "🟦",
      "x": 640,
      "y": 100
    },
    {
      "id": "canary",
      "label": "Canary v2",
      "sub": "10%",
      "icon": "🐤",
      "x": 640,
      "y": 400
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "error rate, p99",
      "icon": "🔥",
      "x": 900,
      "y": 250
    },
    {
      "id": "rollout",
      "label": "Rollout controller",
      "sub": "analysis",
      "icon": "🎛️",
      "w": 180,
      "x": 340,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Promote",
      "steps": [
        {
          "from": "rollout",
          "to": "router",
          "label": "setWeight 10",
          "note": "Only 10% of requests reach v2."
        },
        {
          "from": "router",
          "to": "stable",
          "label": "90%",
          "note": "Most users stay on v1."
        },
        {
          "from": "router",
          "to": "canary",
          "label": "10%",
          "note": "A small, real sample."
        },
        {
          "from": "rollout",
          "to": "prom",
          "label": "query: canary errors vs stable",
          "note": "Analysis runs during the pause."
        },
        {
          "from": "prom",
          "to": "rollout",
          "label": "0.2% vs 0.2% ✓",
          "kind": "ok",
          "note": "No difference: proceed."
        },
        {
          "from": "rollout",
          "to": "router",
          "label": "50% → 100%",
          "kind": "ok",
          "note": "Weights step up until v2 is stable."
        }
      ]
    },
    {
      "name": "Abort",
      "steps": [
        {
          "from": "router",
          "to": "canary",
          "label": "10%",
          "note": "Another release."
        },
        {
          "from": "prom",
          "to": "rollout",
          "label": "canary errors 4.8%",
          "kind": "err",
          "note": "Above the threshold."
        },
        {
          "from": "rollout",
          "to": "router",
          "label": "abort: weight 0",
          "kind": "warn",
          "note": "Traffic goes back to v1 automatically."
        },
        {
          "at": "stable",
          "label": "only 10% saw errors, briefly",
          "kind": "ok",
          "note": "Blast radius limited."
        }
      ]
    }
  ]
};
