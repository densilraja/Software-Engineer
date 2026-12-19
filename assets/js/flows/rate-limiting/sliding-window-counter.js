FLOWS["rate-limiting/sliding-window-counter"] = {
  "title": "Search limit 100 per minute, estimated smoothly",
  "nodes": [
    {
      "id": "client",
      "label": "Ravi's searches",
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
          "label": "GET previous minute count",
          "note": "It is 21:01:15, so 75% of the previous minute still overlaps the window.",
          "vars": {
            "Prev": "84",
            "Curr": "36"
          }
        },
        {
          "from": "client",
          "to": "curr",
          "label": "GET current count",
          "note": "36 searches so far this minute."
        },
        {
          "from": "prev",
          "to": "calc",
          "label": "84 x 0.75 = 63",
          "note": "Assume last minute's searches were evenly spread."
        },
        {
          "from": "curr",
          "to": "calc",
          "label": "+ 36 = 99",
          "note": "Total estimate 99.",
          "vars": {
            "Estimate": "99"
          },
          "code": "estimate = prev * (1 - elapsed) + curr"
        },
        {
          "from": "calc",
          "to": "ok",
          "label": "99 < 100, allow",
          "note": "The search runs and the current counter goes to 37.",
          "kind": "ok",
          "vars": {
            "Curr": "37"
          }
        }
      ]
    },
    {
      "name": "Next request",
      "steps": [
        {
          "from": "client",
          "to": "calc",
          "label": "another search at 21:01:15",
          "note": "One more."
        },
        {
          "from": "calc",
          "to": "no",
          "label": "63 + 37 = 100, reject",
          "note": "429. A smooth rolling limit with only two counters.",
          "kind": "warn",
          "vars": {
            "Estimate": "100"
          }
        }
      ]
    }
  ]
};
