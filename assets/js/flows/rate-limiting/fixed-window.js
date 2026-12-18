FLOWS["rate-limiting/fixed-window"] = {
  "title": "Fixed window (100/min) and the boundary burst",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "api key K",
      "icon": "📱",
      "x": 110,
      "y": 250
    },
    {
      "id": "srv",
      "label": "API server",
      "icon": "⚙️",
      "x": 360,
      "y": 250
    },
    {
      "id": "w1",
      "label": "rl:K:12:00",
      "sub": "count 100",
      "icon": "🔢",
      "x": 680,
      "y": 110
    },
    {
      "id": "w2",
      "label": "rl:K:12:01",
      "sub": "count 100",
      "icon": "🔢",
      "x": 680,
      "y": 390
    },
    {
      "id": "ok",
      "label": "Allowed",
      "sub": "200 in ~1s!",
      "icon": "⚠️",
      "x": 900,
      "y": 250,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Normal",
      "steps": [
        {
          "from": "client",
          "to": "srv",
          "label": "GET /api",
          "note": "GET /api"
        },
        {
          "from": "srv",
          "to": "w1",
          "label": "INCR rl:K:12:00 → 37",
          "note": "One counter per client per minute, with a TTL.",
          "code": "INCR rl:K:12:00\nEXPIRE rl:K:12:00 60"
        },
        {
          "from": "w1",
          "to": "srv",
          "label": "37 ≤ 100 → allow",
          "kind": "ok",
          "note": "37 ≤ 100 → allow"
        }
      ]
    },
    {
      "name": "Edge burst",
      "steps": [
        {
          "from": "client",
          "to": "w1",
          "label": "100 requests at 12:00:59",
          "note": "All within the 12:00 window — allowed."
        },
        {
          "from": "client",
          "to": "w2",
          "label": "100 requests at 12:01:00",
          "kind": "warn",
          "note": "New window, counter starts at 0 — allowed again."
        },
        {
          "from": "w2",
          "to": "ok",
          "label": "200 requests in 2 seconds",
          "kind": "err",
          "note": "Twice the intended rate."
        }
      ]
    }
  ]
};
