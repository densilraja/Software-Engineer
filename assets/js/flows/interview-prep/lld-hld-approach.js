FLOWS["interview-prep/lld-hld-approach"] = {
  "title": "45-minute HLD pacing",
  "nodes": [
    {
      "id": "r",
      "label": "0–10m",
      "sub": "reqs + math",
      "icon": "📋",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "a",
      "label": "10–15m",
      "sub": "API + DB",
      "icon": "🗄️",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "d",
      "label": "15–25m",
      "sub": "diagram v1",
      "icon": "🏗️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "x",
      "label": "25–45m",
      "sub": "deep dive",
      "icon": "🔍",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Time box",
      "steps": [
        {
          "from": "r",
          "to": "a",
          "label": "agree scope",
          "note": "Confirm 3 core features and target QPS/latency.",
          "vars": {
            "Scope": "order, track, pay",
            "2k QP": "2k QPS"
          }
        },
        {
          "from": "a",
          "to": "d",
          "label": "contract ready",
          "note": "Define endpoints and table schema.",
          "vars": {
            "APIs": "POST /orders, GET /orders/{id}"
          }
        },
        {
          "from": "d",
          "to": "x",
          "label": "working v1",
          "kind": "ok",
          "note": "Now spend the second half scaling the real bottlenecks.",
          "vars": {
            "Time": "25 min, v1 done",
            "Next": "cache, queue, shards"
          }
        }
      ]
    }
  ]
};
