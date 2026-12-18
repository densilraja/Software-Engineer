FLOWS["rate-limiting/sliding-window-counter"] = {
  "title": "Weighted estimate: prev × overlap + current (limit 100/min)",
  "nodes": [
    {
      "id": "client",
      "label": "Request",
      "sub": "at 12:01:15",
      "icon": "📱",
      "x": 110,
      "y": 250
    },
    {
      "id": "prev",
      "label": "prev window 12:00",
      "sub": "count 84",
      "icon": "🔢",
      "w": 180,
      "x": 400,
      "y": 100
    },
    {
      "id": "curr",
      "label": "curr window 12:01",
      "sub": "count 36",
      "icon": "🔢",
      "w": 180,
      "x": 400,
      "y": 400
    },
    {
      "id": "calc",
      "label": "Estimate",
      "sub": "84×0.75 + 36 = 99",
      "icon": "🧮",
      "w": 180,
      "x": 680,
      "y": 250
    },
    {
      "id": "ok",
      "label": "Allow",
      "sub": "curr → 37",
      "icon": "✅",
      "x": 900,
      "y": 150,
      "w": 130
    },
    {
      "id": "no",
      "label": "429",
      "icon": "⛔",
      "x": 900,
      "y": 370,
      "w": 120
    }
  ],
  "scenarios": [
    {
      "name": "Allowed",
      "steps": [
        {
          "from": "client",
          "to": "prev",
          "label": "GET prev count",
          "note": "25% into the current minute, 75% of the previous window still overlaps."
        },
        {
          "from": "client",
          "to": "curr",
          "label": "GET curr count",
          "note": "GET curr count"
        },
        {
          "from": "prev",
          "to": "calc",
          "label": "84 × 0.75 = 63",
          "note": "Assumes previous requests were evenly spread."
        },
        {
          "from": "curr",
          "to": "calc",
          "label": "+ 36",
          "note": "+ 36",
          "code": "estimate = prev * (1 - elapsed) + curr"
        },
        {
          "from": "calc",
          "to": "ok",
          "label": "99 < 100 → INCR curr",
          "kind": "ok",
          "note": "Allowed; this request is counted."
        }
      ]
    },
    {
      "name": "Next request",
      "steps": [
        {
          "from": "client",
          "to": "calc",
          "label": "another at 12:01:15",
          "note": "Another at 12:01:15"
        },
        {
          "from": "calc",
          "to": "no",
          "label": "63 + 37 = 100 → reject",
          "kind": "err",
          "note": "Smooth rolling limit with just two counters."
        }
      ]
    }
  ]
};
