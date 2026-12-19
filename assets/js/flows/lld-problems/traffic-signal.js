FLOWS["lld-problems/traffic-signal"] = {
  "title": "A junction controller cycling signals safely",
  "nodes": [
    {
      "id": "ctrl",
      "label": "JunctionController",
      "sub": "timer loop",
      "icon": "🎛️",
      "x": 500,
      "y": 250,
      "w": 200
    },
    {
      "id": "ns",
      "label": "North-South",
      "sub": "Signal",
      "icon": "🚦",
      "x": 500,
      "y": 70,
      "w": 150
    },
    {
      "id": "ew",
      "label": "East-West",
      "sub": "Signal",
      "icon": "🚦",
      "x": 850,
      "y": 250,
      "w": 150
    },
    {
      "id": "sensor",
      "label": "Traffic sensor",
      "sub": "queue length",
      "icon": "📡",
      "x": 150,
      "y": 120,
      "w": 160
    },
    {
      "id": "amb",
      "label": "Ambulance",
      "sub": "emergency",
      "icon": "🚑",
      "x": 150,
      "y": 400,
      "w": 150
    },
    {
      "id": "log",
      "label": "Safety check",
      "sub": "never two greens",
      "icon": "🛡️",
      "x": 500,
      "y": 440,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Normal cycle",
      "steps": [
        {
          "from": "ctrl",
          "to": "ns",
          "label": "GREEN 30s",
          "kind": "ok",
          "note": "North-South gets green. Every signal is a small state machine: GREEN → YELLOW → RED.",
          "vars": {
            "NS": "GREEN 30s"
          }
        },
        {
          "from": "ctrl",
          "to": "ns",
          "label": "YELLOW 5s",
          "kind": "warn",
          "note": "Before switching, yellow gives cars time to clear.",
          "vars": {
            "NS": "YELLOW"
          }
        },
        {
          "from": "ctrl",
          "to": "log",
          "label": "all red 2s",
          "note": "A short all-red phase, and a check that no two conflicting directions are green.",
          "vars": {
            "All": "RED 2s"
          }
        },
        {
          "from": "ctrl",
          "to": "ew",
          "label": "GREEN",
          "kind": "ok",
          "note": "East-West gets its turn.",
          "vars": {
            "EW": "GREEN"
          }
        },
        {
          "from": "sensor",
          "to": "ctrl",
          "label": "EW queue = 40 cars",
          "note": "Sensors can stretch green time for the busier road (a timing strategy).",
          "vars": {
            "EW_queue": "40 cars, green +10s"
          }
        }
      ]
    },
    {
      "name": "Emergency",
      "steps": [
        {
          "from": "amb",
          "to": "ctrl",
          "label": "override: from south",
          "kind": "err",
          "note": "An emergency vehicle requests priority.",
          "vars": {
            "Ambulance": "from south"
          }
        },
        {
          "from": "ctrl",
          "to": "ew",
          "label": "YELLOW → RED",
          "kind": "warn",
          "note": "Cross traffic is stopped safely, never instantly.",
          "vars": {
            "EW": "RED"
          }
        },
        {
          "from": "ctrl",
          "to": "ns",
          "label": "GREEN",
          "kind": "ok",
          "note": "The ambulance's direction gets green, then the normal cycle resumes.",
          "vars": {
            "NS": "GREEN"
          }
        }
      ]
    }
  ]
};
